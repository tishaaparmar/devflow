import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role, Organization } from "@/lib/types";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  organizationId?: number;
  avatar?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  role: Role | null;
  currentOrganization: Organization | null;
  onboardingComplete: boolean;

  // Actions
  setAuth: (user: AuthUser, token: string) => void;
  setRole: (role: Role) => void;
  setOrganization: (org: Organization) => void;
  completeOnboarding: () => void;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      role: null,
      currentOrganization: null,
      onboardingComplete: false,

      setAuth: (user, token) => {
        if (typeof window !== "undefined") localStorage.setItem("devflow_token", token);
        set({ user, token, role: user.role });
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
        if (typeof window !== "undefined") localStorage.removeItem("devflow_token");
        set({
          user: null,
          token: null,
          role: null,
          currentOrganization: null,
          onboardingComplete: false,
        });
      },
    }),
    { name: "devflow-auth" },
  ),
);
