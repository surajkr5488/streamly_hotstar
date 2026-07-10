import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import { authService } from "@/services/authService";
import { secureStorage, AUTH_SESSION_KEY } from "@/utils/secureStorage";
import { AuthApiError, AuthSession, AuthUser, LoginPayload, RegisterPayload } from "@/types/auth";



interface AuthState {
  isRestoring: boolean;
  session: AuthSession | null;
  isSubmitting: boolean;
  error: string | null;
}

type AuthAction =
  | { type: "RESTORE_START" }
  | { type: "RESTORE_DONE"; session: AuthSession | null }
  | { type: "SUBMIT_START" }
  | { type: "SUBMIT_SUCCESS"; session: AuthSession }
  | { type: "SUBMIT_ERROR"; message: string }
  | { type: "CLEAR_ERROR" }
  | { type: "LOGOUT" };

const initialState: AuthState = {
  isRestoring: true,
  session: null,
  isSubmitting: false,
  error: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "RESTORE_START":
      return { ...state, isRestoring: true };
    case "RESTORE_DONE":
      return { ...state, isRestoring: false, session: action.session };
    case "SUBMIT_START":
      return { ...state, isSubmitting: true, error: null };
    case "SUBMIT_SUCCESS":
      return { ...state, isSubmitting: false, session: action.session, error: null };
    case "SUBMIT_ERROR":
      return { ...state, isSubmitting: false, error: action.message };
    case "CLEAR_ERROR":
      return { ...state, error: null };
    case "LOGOUT":
      return { ...state, session: null, error: null };
    default:
      return state;
  }
}

interface AuthContextValue {
  isRestoring: boolean;
  isAuthenticated: boolean;
  isSubmitting: boolean;
  error: string | null;
  user: AuthUser | null;
  token: string | null;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function isSessionValid(session: AuthSession | null): session is AuthSession {
  return !!session && session.expiresAt > Date.now();
}

async function persistSession(session: AuthSession): Promise<void> {
  await secureStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

async function clearPersistedSession(): Promise<void> {
  await secureStorage.removeItem(AUTH_SESSION_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    let active = true;
    (async () => {
      dispatch({ type: "RESTORE_START" });
      try {
        const raw = await secureStorage.getItem(AUTH_SESSION_KEY);
        const parsed: AuthSession | null = raw ? JSON.parse(raw) : null;
        if (!active) return;
        if (isSessionValid(parsed)) {
          dispatch({ type: "RESTORE_DONE", session: parsed });
        } else {
          if (parsed) await clearPersistedSession();
          dispatch({ type: "RESTORE_DONE", session: null });
        }
      } catch {
        if (active) dispatch({ type: "RESTORE_DONE", session: null });
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    dispatch({ type: "SUBMIT_START" });
    try {
      const session = await authService.login(payload);
      await persistSession(session);
      dispatch({ type: "SUBMIT_SUCCESS", session });
    } catch (err) {
      const message = err instanceof AuthApiError ? err.message : "Something went wrong. Please try again.";
      dispatch({ type: "SUBMIT_ERROR", message });
      throw err;
    }
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    dispatch({ type: "SUBMIT_START" });
    try {
      const session = await authService.register(payload);
      await persistSession(session);
      dispatch({ type: "SUBMIT_SUCCESS", session });
    } catch (err) {
      const message = err instanceof AuthApiError ? err.message : "Something went wrong. Please try again.";
      dispatch({ type: "SUBMIT_ERROR", message });
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    const currentToken = state.session?.token;

    dispatch({ type: "LOGOUT" });
    await clearPersistedSession();
    if (currentToken) {
      try {
        await authService.logout(currentToken);
      } catch {
        clearError();
      }
    }
  }, [state.session?.token]);

  const clearError = useCallback(() => dispatch({ type: "CLEAR_ERROR" }), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isRestoring: state.isRestoring,
      isAuthenticated: isSessionValid(state.session),
      isSubmitting: state.isSubmitting,
      error: state.error,
      user: state.session?.user ?? null,
      token: state.session?.token ?? null,
      login,
      register,
      logout,
      clearError,
    }),
    [state, login, register, logout, clearError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
