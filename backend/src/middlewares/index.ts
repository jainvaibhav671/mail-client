import { createMiddleware } from "hono/factory";
import { getCookie } from "hono/cookie";
import { verify } from "hono/jwt";
import getEnvVar from "@/lib/env";

const AUTH_COOKIE_NAME = "auth-token";

export interface SessionUser {
  sub: string;
  email: string;
  name?: string;
  provider?: string;
}

/**
 * Shared auth middleware that validates the session cookie.
 * Works with both Google OIDC sessions and GitHub minted sessions,
 * since both use the same JWT signing secret and cookie name.
 *
 * Use `getSessionUser(c)` in route handlers to access the authenticated user.
 */
export const requireAuth = createMiddleware(async (c, next) => {
  const token = getCookie(c, AUTH_COOKIE_NAME);

  if (!token) {
    return c.json({ error: "Authentication required" }, 401);
  }

  try {
    const payload = await verify(token, getEnvVar().oauth.google.auth_secret);

    // Check session expiry
    const now = Math.floor(Date.now() / 1000);
    if (payload.ssnexp && (payload.ssnexp as number) < now) {
      return c.json({ error: "Session expired" }, 401);
    }

    c.set("sessionUser", {
      sub: payload.sub as string,
      email: payload.email as string,
      name: (payload.name as string) ?? undefined,
      provider: (payload.provider as string) ?? "google",
    } satisfies SessionUser);

    await next();
  } catch {
    return c.json({ error: "Invalid session" }, 401);
  }
});

/**
 * Extract the session user from the context.
 * Must be used after the `requireAuth` middleware.
 */
export function getSessionUser(c: { get: (key: string) => unknown }): SessionUser {
  const user = c.get("sessionUser") as SessionUser | undefined;
  if (!user) {
    throw new Error(
      "getSessionUser() called without requireAuth middleware. " +
      "Ensure requireAuth is applied to this route.",
    );
  }
  return user;
}
