import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Role, Organization, AuthResponse, MeResponse } from "@/lib/types";
import {
  clearStoredToken,
  getStoredToken,
  isValidJwtFormat,
  purgeInvalidStoredToken,
  setStoredToken,
} from "@/lib/api";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  organizationId?: string;
  avatar?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  role: Role | null;
  currentOrganization: Organization | null;
  onboardingComplete: boolean;
  hydrated: boolean;

  setAuth: (user: AuthUser, token: string) => void;
  setAuthFromResponse: (response: AuthResponse) => void;
  restoreSession: (response: MeResponse, organization?: Organization | null) => void;
  setRole: (role: Role) => void;
  setOrganization: (org: Organization) => void;
  completeOnboarding: () => void;
  logout: () => void;
  setHydrated: (hydrated: boolean) => void;
}

function authUserFromResponse(response: AuthResponse | MeResponse): AuthUser {
  return {
    id: response.id,
    name: response.name,
    email: response.email,
    role: response.role,
    organizationId: response.organizationId ?? undefined,
  };
}

function syncTokenToStorage(token: string | null): void {
  if (!token) {
    clearStoredToken();
    return;
  }
  if (isValidJwtFormat(token)) {
    setStoredToken(token);
  } else {
    clearStoredToken();
  }
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      role: null,
      currentOrganization: null,
      onboardingComplete: false,
      hydrated: false,

      setAuth: (user, token) => {
        syncTokenToStorage(token);
        set({
          user,
          token: isValidJwtFormat(token) ? token : null,
          role: user.role,
        });
      },

      setAuthFromResponse: (response) => {
        const user = authUserFromResponse(response);
        const token = response.accessToken;
        syncTokenToStorage(token);
        set({
          user,
          token: isValidJwtFormat(token) ? token : null,
          role: user.role,
          onboardingComplete: Boolean(user.organizationId),
        });
      },

      restoreSession: (response, organization = null) => {
        const user = authUserFromResponse(response);
        const token = getStoredToken();
        set({
          user,
          token,
          role: user.role,
          currentOrganization: organization,
          onboardingComplete: Boolean(user.organizationId && organization),
        });
      },

      setRole: (role) => {
        set((state) => ({
          role,
          user: state.user ? { ...state.user, role } : null,
        }));
      },

      setOrganization: (org) => {
        set((state) => ({
          currentOrganization: org,
          user: state.user ? { ...state.user, organizationId: org.id } : null,
        }));
      },

      completeOnboarding: () => {
        set({ onboardingComplete: true });
      },

      logout: () => {
        clearStoredToken();
        set({
          user: null,
          token: null,
          role: null,
          currentOrganization: null,
          onboardingComplete: false,
        });
      },

      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "devflow-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        role: state.role,
        currentOrganization: state.currentOrganization,
        onboardingComplete: state.onboardingComplete,
      }),
      onRehydrateStorage: () => () => {
        purgeInvalidStoredToken();

        const storedToken = getStoredToken();
        const store = useAuth.getState();

        if (!storedToken) {
          store.logout();
          store.setHydrated(true);
          return;
        }

        if (store.token !== storedToken) {
          if (store.user) {
            store.setAuth(store.user, storedToken);
          } else {
            store.setHydrated(true);
          }
          return;
        }

        store.setHydrated(true);
      },
    },
  ),
);
