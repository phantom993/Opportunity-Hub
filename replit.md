# OpportunityHub

## Overview

OpportunityHub is a cross-platform mobile application built with Expo/React Native that helps users discover, search, save, and manage career opportunities including internships, full-time jobs, part-time positions, hackathons, and events. The app features a tab-based navigation with Home, Search, Saved, and Profile screens, along with detailed opportunity views and user authentication.

The project uses a dual architecture: an Expo/React Native frontend for the mobile/web UI and an Express.js backend server. Currently, the app primarily uses local seed data and AsyncStorage for persistence, with a PostgreSQL database schema defined but not yet fully integrated into the application flow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (Expo/React Native)

- **Framework**: Expo SDK 54 with React Native 0.81, using the new architecture (`newArchEnabled: true`)
- **Routing**: expo-router with file-based routing. Tabs layout at `app/(tabs)/` with four tabs: Home (index), Search, Saved, Profile. Modal auth screen at `app/auth.tsx`. Dynamic route at `app/opportunity/[id].tsx`
- **State Management**: React Context (`lib/auth-context.tsx`) for auth state and saved bookmarks. TanStack React Query (`@tanstack/react-query`) is set up for server data fetching via `lib/query-client.ts`
- **Local Storage**: AsyncStorage (`lib/storage.ts`) for persisting user profile, saved opportunity IDs, and auth credentials locally on device
- **Data**: Currently uses hardcoded seed data (`lib/seed-data.ts`) for opportunities rather than fetching from the API server. This is a key area for future development — connecting the frontend to backend API routes
- **Styling**: Plain React Native StyleSheet with a custom color system supporting light/dark themes (`constants/colors.ts`). Uses Inter font family via `@expo-google-fonts/inter`
- **Platform Support**: iOS, Android, and Web. Platform-specific adjustments throughout (web insets, haptics only on native, blur effects on iOS)
- **Key Libraries**: expo-haptics, expo-image, expo-linear-gradient, react-native-gesture-handler, react-native-reanimated, react-native-keyboard-controller, react-native-safe-area-context

### Backend (Express.js)

- **Server**: Express 5 (`server/index.ts`) with CORS configuration for Replit domains and localhost
- **Routes**: Registered in `server/routes.ts` — currently a skeleton with no API endpoints defined yet. Routes should be prefixed with `/api`
- **Storage Layer**: `server/storage.ts` defines an `IStorage` interface with a `MemStorage` in-memory implementation. Currently only has user CRUD methods
- **Database Schema**: Defined in `shared/schema.ts` using Drizzle ORM with PostgreSQL. Currently only has a `users` table with id, username, and password fields. Uses `drizzle-zod` for schema validation
- **Database Config**: `drizzle.config.ts` configured for PostgreSQL, expects `DATABASE_URL` environment variable. Migrations output to `./migrations`
- **Static Serving**: In production, the server serves a static build of the Expo web app. In development, it proxies to the Expo dev server

### Build & Development

- **Development**: Two processes run together — `expo:dev` for the Expo dev server and `server:dev` for the Express backend (using tsx)
- **Production Build**: `expo:static:build` creates a static web build via a custom script (`scripts/build.js`), `server:build` bundles the server with esbuild, and `server:prod` runs the production server
- **Database Migrations**: `db:push` uses drizzle-kit to push schema changes to PostgreSQL
- **Patches**: Uses `patch-package` (postinstall script)

### Key Architectural Decisions

1. **Seed data vs API**: The app currently renders opportunities from a local `SEED_OPPORTUNITIES` array. The backend has no opportunity-related routes or database tables yet. To make this a real app, you'd need to add opportunity tables to the schema, create API routes, and connect the frontend via React Query.

2. **Auth is local-only**: Authentication currently stores credentials in AsyncStorage without any server-side validation. The server has a users table schema but no auth endpoints.

3. **Shared schema pattern**: The `shared/` directory contains Drizzle schema definitions that can be imported by both server code and (theoretically) client code for type sharing.

4. **Color system**: `getColors(scheme)` returns the appropriate light/dark color palette. Category-specific colors are defined for visual differentiation of opportunity types.

## External Dependencies

- **PostgreSQL**: Required for the database (Drizzle ORM configured for PostgreSQL dialect). Needs `DATABASE_URL` environment variable
- **Expo Services**: Uses Expo's build and development tooling. The app is configured for Replit's hosting environment with `REPLIT_DEV_DOMAIN` and `REPLIT_DOMAINS` environment variables
- **AsyncStorage**: `@react-native-async-storage/async-storage` for client-side persistence
- **No external APIs currently**: All opportunity data is hardcoded seed data. Apply links point to real company career pages but are just static URLs in the seed data
- **Fonts**: Inter font loaded from `@expo-google-fonts/inter`