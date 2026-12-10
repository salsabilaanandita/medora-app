'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  authenticate,
  clearSession,
  readSession,
  registerPatient,
  restoreUser,
  savePatientProfile,
  saveSession,
  type AuthUser,
  type PatientProfile,
  type PatientRegistration,
  type UserRole,
} from '@/lib/auth';

interface AuthContextValue {
  currentUser: AuthUser | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: PatientRegistration) => Promise<AuthUser>;
  updatePatientProfile: (profile: PatientProfile) => AuthUser;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        const session = readSession();
        if (session) setCurrentUser(restoreUser(session));
      } catch (error) {
        setAuthError(errorMessage(error));
      } finally {
        setIsLoading(false);
      }
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const user = await authenticate(email, password);
    saveSession(user);
    setCurrentUser(user);
    setAuthError(null);
    return user;
  }, []);

  const register = useCallback(async (input: PatientRegistration) => {
    return registerPatient(input);
  }, []);

  const updatePatientProfile = useCallback((profile: PatientProfile) => {
    if (!currentUser || currentUser.role !== 'patient') {
      throw new Error('Sign in with a patient account to update this profile.');
    }
    const user = savePatientProfile(currentUser.id, profile);
    setCurrentUser(user);
    setAuthError(null);
    return user;
  }, [currentUser]);

  const logout = useCallback(() => {
    clearSession();
    setCurrentUser(null);
    setAuthError(null);
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      role: currentUser?.role ?? null,
      isAuthenticated: Boolean(currentUser),
      isLoading,
      authError,
      login,
      register,
      updatePatientProfile,
      logout,
    }),
    [authError, currentUser, isLoading, login, logout, register, updatePatientProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider.');
  return context;
}
