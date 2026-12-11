export type AppRole = "USER" | "PROVIDER" | "ADMIN";

export type AccessTokenClaims = {
  sub: string;
  email?: string;
  roles: AppRole[];
  type?: string;
};

const isAppRole = (value: unknown): value is AppRole => {
  return value === "USER" || value === "PROVIDER" || value === "ADMIN";
};

function normalizeRoles(payload: Record<string, unknown>): AppRole[] {
  const roles = new Set<AppRole>();

  // New multi-role JWT format.
  if (Array.isArray(payload.roles)) {
    for (const role of payload.roles) {
      if (isAppRole(role)) {
        roles.add(role);
      }
    }
  }

  // Legacy single-role JWT compatibility.
  if (roles.size === 0 && isAppRole(payload.role)) {
    roles.add(payload.role);
  }

  if (roles.size === 0) {
    throw new Error("No valid application roles found.");
  }

  return Array.from(roles);
}

/**
 * Decodes the payload of a JWT.
 *
 * Supports:
 *
 * New format:
 * {
 *   sub: "...",
 *   roles: ["USER", "PROVIDER"]
 * }
 *
 * Legacy format:
 * {
 *   sub: "...",
 *   role: "USER"
 * }
 *
 * IMPORTANT:
 * Decoding does not verify the JWT signature.
 * The backend remains responsible for token validation
 * and authorization.
 */
export function decodeAccessToken(token: string): AccessTokenClaims {
  try {
    const parts = token.split(".");

    if (parts.length !== 3) {
      throw new Error("Invalid JWT format.");
    }

    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");

    const paddedBase64 = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );

    const binary = atob(paddedBase64);

    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0),
    );

    const payload = JSON.parse(new TextDecoder().decode(bytes)) as Record<
      string,
      unknown
    >;

    if (typeof payload.sub !== "string" || payload.sub.trim().length === 0) {
      throw new Error("JWT subject is missing.");
    }

    if (payload.type !== undefined && payload.type !== "access") {
      throw new Error("Token is not an access token.");
    }

    const roles = normalizeRoles(payload);

    return {
      sub: payload.sub,
      email: typeof payload.email === "string" ? payload.email : undefined,
      roles,
      type: typeof payload.type === "string" ? payload.type : undefined,
    };
  } catch {
    throw new Error("Unable to read access-token claims.");
  }
}
