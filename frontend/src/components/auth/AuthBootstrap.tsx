import { useEffect, useRef } from "react";
import { useAuth } from "@/stores/auth";
import { authService } from "@/lib/api/auth.service";
import { organizationsService } from "@/lib/api/organizations.service";
import { getStoredToken } from "@/lib/api";

/**
 * Validates persisted JWT on app load and restores the authenticated session.
 */
export function AuthBootstrap() {
  const hydrated = useAuth((s) => s.hydrated);
  const token = useAuth((s) => s.token);
  const restoreSession = useAuth((s) => s.restoreSession);
  const logout = useAuth((s) => s.logout);
  const validatedRef = useRef(false);

  useEffect(() => {
    if (!hydrated || validatedRef.current) return;

    const storedToken = getStoredToken();
    if (!storedToken && !token) {
      validatedRef.current = true;
      return;
    }

    validatedRef.current = true;

    authService
      .me()
      .then(async (me) => {
        let organization = null;
        if (me.organizationId) {
          try {
            organization = await organizationsService.getById(me.organizationId);
          } catch {
            organization = null;
          }
        }
        restoreSession(me, organization);
      })
      .catch(() => {
        logout();
      });
  }, [hydrated, token, restoreSession, logout]);

  return null;
}
