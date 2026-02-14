import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserProfile } from "./types";

const KEYS = {
  USER: "opportunity_hub_user",
  SAVED: "opportunity_hub_saved",
  AUTH: "opportunity_hub_auth",
};

export async function getUser(): Promise<UserProfile | null> {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export async function saveUser(user: UserProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
}

export async function getSavedIds(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.SAVED);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function toggleSaved(opportunityId: string): Promise<string[]> {
  const saved = await getSavedIds();
  const idx = saved.indexOf(opportunityId);
  if (idx >= 0) {
    saved.splice(idx, 1);
  } else {
    saved.push(opportunityId);
  }
  await AsyncStorage.setItem(KEYS.SAVED, JSON.stringify(saved));
  return saved;
}

export async function getAuthState(): Promise<{ email: string; password: string } | null> {
  try {
    const data = await AsyncStorage.getItem(KEYS.AUTH);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export async function saveAuthState(email: string, password: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.AUTH, JSON.stringify({ email, password }));
}

export async function clearAuth(): Promise<void> {
  await AsyncStorage.multiRemove([KEYS.USER, KEYS.SAVED, KEYS.AUTH]);
}
