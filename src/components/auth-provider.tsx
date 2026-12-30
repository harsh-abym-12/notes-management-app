"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { z } from "zod";
import {
  authenticateDemoUser,
  clearDemoSession,
  getSavedDemoUser,
  registerDemoUser,
  type DemoUser,
} from "@/lib/demo-auth";

const AUTH_CHANGE_EVENT = "notes-demo-auth-change";
const SERVER_SNAPSHOT = JSON.stringify({
  isReady: false,
  user: null,
  loadError: null,
});

const authSnapshotSchema = z.object({
  isReady: z.boolean(),
  user: z
    .object({
      id: z.string().uuid(),
      fullName: z.string(),
      email: z.string().email(),
    })
    .nullable(),
  loadError: z.string().nullable(),
});

type AuthSnapshot = z.infer<typeof authSnapshotSchema>;

type AuthContextValue = {
  user: DemoUser | null;
  isReady: boolean;
  loadError: string | null;
  signUp: (input: {
    fullName: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
  logOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

function getClientSnapshot() {
  try {
    return JSON.stringify({
      isReady: true,
      user: getSavedDemoUser(),
      loadError: null,
    });
  } catch (error) {
    return JSON.stringify({
      isReady: true,
      user: null,
      loadError: getErrorMessage(error, "Unable to read the saved demo session."),
    });
  }
}

function subscribeToAuthChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
  };
}

function publishAuthChange() {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const serializedSnapshot = useSyncExternalStore(
    subscribeToAuthChanges,
    getClientSnapshot,
    () => SERVER_SNAPSHOT,
  );
  const snapshot = useMemo<AuthSnapshot>(
    () => authSnapshotSchema.parse(JSON.parse(serializedSnapshot)),
    [serializedSnapshot],
  );

  const signUp = useCallback(
    async (input: { fullName: string; email: string; password: string }) => {
      await registerDemoUser(input);
      publishAuthChange();
    },
    [],
  );

  const logIn = useCallback(async (email: string, password: string) => {
    await authenticateDemoUser(email, password);
    publishAuthChange();
  }, []);

  const logOut = useCallback(() => {
    clearDemoSession();
    publishAuthChange();
  }, []);

  const value = useMemo(
    () => ({
      user: snapshot.user,
      isReady: snapshot.isReady,
      loadError: snapshot.loadError,
      signUp,
      logIn,
      logOut,
    }),
    [snapshot, signUp, logIn, logOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
}
