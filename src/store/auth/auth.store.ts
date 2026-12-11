import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { AppRole } from "@/lib/auth/jwt";
import type { Workspace } from "@/shared/constants/workspaces";

export type { Workspace };

export type User = {
  userId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  profilePhotoUrl: string | null;
  createdAt: string;
  roles: AppRole[];
  activeWorkspace: Workspace;
};

type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  hydrated: boolean;

  setHydrated: (hydrated: boolean) => void;

  setAuth: (data: {
    user: User;
    accessToken: string;
    refreshToken: string;
  }) => void;

  setUser: (user: User) => void;

  setActiveWorkspace: (workspace: Workspace) => void;

  updateAccessToken: (accessToken: string) => void;
  updateRefreshToken: (refreshToken: string) => void;

  logout: () => void;
};

const AUTH_STORAGE_VERSION = 2;

const isAppRole = (value: unknown): value is AppRole => {
  return value === "USER" || value === "PROVIDER" || value === "ADMIN";
};

export function canAccessWorkspace(
  roles: AppRole[],
  workspace: Workspace,
): boolean {
  if (workspace === "CUSTOMER") {
    return roles.includes("USER");
  }

  return roles.includes("PROVIDER");
}

export function getDefaultWorkspace(roles: AppRole[]): Workspace {
  if (roles.includes("USER")) {
    return "CUSTOMER";
  }

  if (roles.includes("PROVIDER")) {
    return "PROVIDER";
  }

  return "CUSTOMER";
}

function normalizeUser(
  value: unknown,
  previousUser?: User | null,
): User | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const raw = value as Record<string, unknown>;

  if (typeof raw.userId !== "string" || typeof raw.email !== "string") {
    return null;
  }

  const roles = new Set<AppRole>();

  if (Array.isArray(raw.roles)) {
    raw.roles.forEach((role) => {
      if (isAppRole(role)) {
        roles.add(role);
      }
    });
  }

  // Legacy single-role persistence migration.
  if (roles.size === 0 && isAppRole(raw.role)) {
    roles.add(raw.role);
  }

  if (roles.size === 0) {
    return null;
  }

  const normalizedRoles = Array.from(roles);

  const requestedWorkspace =
    raw.activeWorkspace === "CUSTOMER" || raw.activeWorkspace === "PROVIDER"
      ? raw.activeWorkspace
      : previousUser?.activeWorkspace;

  const activeWorkspace =
    requestedWorkspace &&
    canAccessWorkspace(normalizedRoles, requestedWorkspace)
      ? requestedWorkspace
      : getDefaultWorkspace(normalizedRoles);

  return {
    userId: raw.userId,
    email: raw.email,

    firstName: typeof raw.firstName === "string" ? raw.firstName : null,

    lastName: typeof raw.lastName === "string" ? raw.lastName : null,

    phone: typeof raw.phone === "string" ? raw.phone : null,

    profilePhotoUrl:
      typeof raw.profilePhotoUrl === "string" ? raw.profilePhotoUrl : null,

    createdAt: typeof raw.createdAt === "string" ? raw.createdAt : "",

    roles: normalizedRoles,
    activeWorkspace,
  };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      hydrated: false,

      setHydrated: (hydrated) => {
        set({ hydrated });
      },

      setAuth: ({ user, accessToken, refreshToken }) => {
        const normalizedUser = normalizeUser(user);

        if (!normalizedUser) {
          throw new Error("Invalid authenticated user.");
        }

        set({
          user: normalizedUser,
          accessToken,
          refreshToken,
        });
      },

      setUser: (user) => {
        const previousUser = get().user;

        const normalizedUser = normalizeUser(user, previousUser);

        if (!normalizedUser) {
          throw new Error("Invalid authenticated user.");
        }

        set({
          user: normalizedUser,
        });
      },

      setActiveWorkspace: (workspace) => {
        const user = get().user;

        if (!user) {
          return;
        }

        if (!canAccessWorkspace(user.roles, workspace)) {
          console.warn(
            `User is not authorized to access the ${workspace} workspace.`,
          );
          return;
        }

        set({
          user: {
            ...user,
            activeWorkspace: workspace,
          },
        });
      },

      updateAccessToken: (accessToken) => {
        set({ accessToken });
      },

      updateRefreshToken: (refreshToken) => {
        set({ refreshToken });
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
        });
      },
    }),
    {
      name: "auth-storage",
      version: AUTH_STORAGE_VERSION,

      migrate: (persistedState) => {
        const state = persistedState as Record<string, unknown> | undefined;

        if (!state) {
          return {
            user: null,
            accessToken: null,
            refreshToken: null,
            hydrated: false,
          };
        }

        return {
          ...state,
          user: normalizeUser(state.user),

          accessToken:
            typeof state.accessToken === "string" ? state.accessToken : null,

          refreshToken:
            typeof state.refreshToken === "string" ? state.refreshToken : null,

          hydrated: false,
        };
      },

      onRehydrateStorage: () => {
        return (state) => {
          state?.setHydrated(true);
        };
      },
    },
  ),
);
