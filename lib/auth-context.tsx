import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from "react";
import { UserProfile } from "./types";
import * as storage from "./storage";

interface AuthContextValue {
  user: UserProfile | null;
  isLoading: boolean;
  isLoggedIn: boolean;
  savedIds: string[];
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  toggleBookmark: (id: string) => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [savedUser, saved] = await Promise.all([
        storage.getUser(),
        storage.getSavedIds(),
      ]);
      if (savedUser) setUser(savedUser);
      setSavedIds(saved);
      setIsLoading(false);
    })();
  }, []);

  const login = async (email: string, _password: string) => {
    const existing = await storage.getUser();
    if (existing && existing.email === email) {
      setUser(existing);
    } else {
      const newUser: UserProfile = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: email.split("@")[0],
        email,
        interests: [],
        savedOpportunities: [],
      };
      await storage.saveUser(newUser);
      await storage.saveAuthState(email, _password);
      setUser(newUser);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    const newUser: UserProfile = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name,
      email,
      interests: [],
      savedOpportunities: [],
    };
    await storage.saveUser(newUser);
    await storage.saveAuthState(email, password);
    setUser(newUser);
  };

  const logout = async () => {
    await storage.clearAuth();
    setUser(null);
    setSavedIds([]);
  };

  const toggleBookmark = async (id: string) => {
    const newSaved = await storage.toggleSaved(id);
    setSavedIds(newSaved);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    await storage.saveUser(updated);
    setUser(updated);
  };

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isLoggedIn: !!user,
      savedIds,
      login,
      signup,
      logout,
      toggleBookmark,
      updateProfile,
    }),
    [user, isLoading, savedIds]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
