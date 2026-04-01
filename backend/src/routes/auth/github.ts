import { Hono } from "hono";
import { setCookie } from "hono/cookie";
import { sign } from "hono/jwt";
import getEnvVar from "@/lib/env";
import { getCookieDomain } from "@/lib/utils";
import { githubAuth } from "@hono/oauth-providers/github";
import { HTTPException } from "hono/http-exception";
import {
  findOrCreateUser,
  getOrCreateDevice,
  storeTokens,
} from "@/services/auth-service";

const SESSION_EXPIRY = 60 * 60 * 24; // 1 day, matches OIDC middleware default
const REFRESH_INTERVAL = 15 * 60; // 15 minutes

const githubRouter = new Hono();

// GitHub OAuth middleware — only applied to the callback route
// so that /me doesn't trigger a redirect loop.
githubRouter.use(
  "/callback",
  githubAuth({
    client_id: getEnvVar().oauth.github.client_id,
    client_secret: getEnvVar().oauth.github.secret,
    redirect_uri: getEnvVar().oauth.github.redirect_uri,
    scope: ["read:user", "user:email"],
    oauthApp: true,
  }),
);

// Callback route: after GitHub OAuth completes, mint a session cookie
// that matches the format used by @hono/oidc-auth for Google.
githubRouter.get("/callback", async (c) => {
  const token = c.get("token");
  const user = c.get("user-github");

  if (typeof user === "undefined") {
    throw new HTTPException(401, {
      message: "GitHub authentication failed: no user data returned",
    });
  }

  // Persist user + provider link to DB
  const dbUser = await findOrCreateUser({
    email: user.email ?? `${user.login}@github.com`,
    name: user.name ?? user.login ?? null,
    avatarUrl: user.avatar_url ?? null,
    provider: "github",
    providerUserId: String(user.id),
  });

  // Create a device record (using a simple fingerprint for web)
  const userAgent = c.req.header("user-agent") ?? "unknown";
  const fingerprint = `web-${Bun.hash(userAgent)}`;
  const device = await getOrCreateDevice(dbUser.id, fingerprint, userAgent.slice(0, 255));

  // Store the GitHub access token
  await storeTokens({
    userId: dbUser.id,
    deviceId: device.id,
    provider: "github",
    accessToken: token?.token ?? null,
    refreshToken: null, // GitHub OAuth Apps don't issue refresh tokens
    expiresAt: token?.expires_in
      ? new Date(Date.now() + token.expires_in * 1000)
      : null,
  });

  // Mint a session JWT matching the OIDC middleware's cookie format.
  // This allows a single auth middleware to validate sessions from both providers.
  const now = Math.floor(Date.now() / 1000);
  const sessionPayload = {
    sub: String(user.id),
    email: user.email ?? `${user.login}@github.com`,
    name: user.name ?? user.login ?? "",
    provider: "github",
    // rtk/rtkexp: GitHub OAuth Apps don't support refresh tokens,
    // so we set rtk to empty and rtkexp far in the future to avoid
    // the OIDC middleware trying to refresh.
    rtk: "",
    rtkexp: now + SESSION_EXPIRY,
    ssnexp: now + SESSION_EXPIRY,
  };

  const sessionJwt = await sign(
    sessionPayload,
    getEnvVar().oauth.google.auth_secret,
  );

  setCookie(c, "auth-token", sessionJwt, {
    path: "/",
    domain: getCookieDomain(),
    httpOnly: true,
    secure: getEnvVar().env !== "development",
    sameSite: "Lax",
    maxAge: SESSION_EXPIRY,
  });

  // Redirect to frontend after login
  return c.redirect(getEnvVar().web_base_url);
});

export default githubRouter;
