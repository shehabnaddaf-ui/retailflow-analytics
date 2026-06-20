"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  AUTH_STORAGE_KEY,
  USER_PROFILE_STORAGE_KEY,
} from "@/constants/translations";
import {
  DEMO_EMAIL,
  DEMO_PASSWORD,
  defaultUser,
  type UserProfile,
} from "@/lib/data";

type AuthContextValue = {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: UserProfile;
  login: (email: string, password: string, remember: boolean) => boolean;
  logout: () => void;
  updateProfile: (profile: UserProfile) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readAuthState(): boolean {
  if (typeof window === "undefined") return false;
  return (
    localStorage.getItem(AUTH_STORAGE_KEY) === "true" ||
    sessionStorage.getItem(AUTH_STORAGE_KEY) === "true"
  );
}

function readProfile(): UserProfile {
  if (typeof window === "undefined") return defaultUser;
  try {
    const stored = localStorage.getItem(USER_PROFILE_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as UserProfile) : defaultUser;
  } catch {
    return defaultUser;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserProfile>(defaultUser);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate auth from storage on mount
    setIsAuthenticated(readAuthState());
    setUser(readProfile());
    setIsLoading(false);
  }, []);

  const login = useCallback(
    (email: string, password: string, remember: boolean) => {
      const valid =
        email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;

      if (!valid) return false;

      if (remember) {
        localStorage.setItem(AUTH_STORAGE_KEY, "true");
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
      } else {
        sessionStorage.setItem(AUTH_STORAGE_KEY, "true");
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }

      setIsAuthenticated(true);
      return true;
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
    router.push("/login");
  }, [router]);

  const updateProfile = useCallback((profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(profile));
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated,
      isLoading,
      user,
      login,
      logout,
      updateProfile,
    }),
    [isAuthenticated, isLoading, user, login, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
