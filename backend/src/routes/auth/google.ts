import { Hono } from "hono";
import { getCookie, setCookie, deleteCookie } from "hono/cookie";
import { sign } from "hono/jwt";
import * as oauth2 from "oauth4webapi";
import {
  oidcAuthMiddleware,
  getAuth,
  revokeSession,
  initOidcAuthMiddleware,
  getAuthorizationServer,
  getClient,
} from "@hono/oidc-auth";
import type {
  OidcAuth,
  IDToken,
  TokenEndpointResponses,
} from "@hono/oidc-auth";
import getEnvVar from "@/lib/env";
import { getCookieDomain } from "@/lib/utils";
import { findOrCreateUser } from "@/services/auth-service";

const REFRESH_INTERVAL = 15 * 60; // 15 minutes
const SESSION_EXPIRY = 60 * 60 * 24; // 1 day

const googleRouter = new Hono();

googleRouter.use(
  initOidcAuthMiddleware({
    OIDC_CLIENT_ID: getEnvVar().oauth.google.client_id,
    OIDC_CLIENT_SECRET: getEnvVar().oauth.google.secret,
    OIDC_AUTH_SECRET: getEnvVar().oauth.google.auth_secret,
    OIDC_REDIRECT_URI: getEnvVar().oauth.google.redirect_uri,
    OIDC_AUTH_EXTERNAL_URL: getEnvVar().base_url,
    OIDC_COOKIE_NAME: "auth-token",
    OIDC_COOKIE_DOMAIN: getCookieDomain(),
    OIDC_COOKIE_PATH: "/",
    OIDC_ISSUER: "https://accounts.google.com",
    OIDC_SCOPES: "openid email profile",
  }),
);

// Claims hook to capture name + picture from Google's ID token.
const oidcClaimsHook = async (
  orig: OidcAuth | undefined,
  claims: IDToken | undefined,
  _response: TokenEndpointResponses,
) => {
  return {
    sub: claims?.sub ?? orig?.sub ?? "",
    email: (claims?.email as string) ?? (orig?.email as string) ?? "",
    name: (claims?.name as string) ?? (orig?.name as string) ?? "",
    picture: (claims?.picture as string) ?? (orig?.picture as string) ?? "",
  };
};

googleRouter.get("/logout", async (c) => {
  await revokeSession(c);
  return c.redirect(getEnvVar().web_base_url);
});

// Handle the OAuth callback ourselves instead of using processOAuthCallback,
// so we control the final redirect destination.
googleRouter.get("/callback", async (c) => {
  const as = await getAuthorizationServer(c);
  const client = getClient(c);
  const redirectUri = getEnvVar().oauth.google.redirect_uri;
  const path = new URL(redirectUri, c.req.url).pathname;

  // Read and clean up the PKCE / state cookies
  const state = getCookie(c, "state");
  deleteCookie(c, "state", { path });
  const nonce = getCookie(c, "nonce");
  deleteCookie(c, "nonce", { path });
  const code_verifier = getCookie(c, "code_verifier");
  deleteCookie(c, "code_verifier", { path });
  deleteCookie(c, "continue", { path });

  if (!state || !nonce || !code_verifier) {
    return c.json({ error: "Missing required parameters / cookies" }, 400);
  }

  // Validate the authorization response
  const currentUrl = new URL(c.req.url);
  const params = oauth2.validateAuthResponse(as, client, currentUrl, state);
  if (oauth2.isOAuth2Error(params)) {
    return c.json({ error: `OAuth error: ${params.error}` }, 500);
  }

  // Exchange authorization code for tokens
  const response = await oauth2.authorizationCodeGrantRequest(
    as,
    client,
    params,
    redirectUri,
    code_verifier,
  );
  const result = await oauth2.processAuthorizationCodeOpenIDResponse(
    as,
    client,
    response,
    nonce,
  );

  if (oauth2.isOAuth2Error(result)) {
    return c.json({ error: `Token exchange failed: ${result.error}` }, 500);
  }

  // Extract claims via our hook
  const idTokenClaims = oauth2.getValidatedIdTokenClaims(result);
  const claims = await oidcClaimsHook(undefined, idTokenClaims, result);

  // Build the session payload (same format as the OIDC middleware)
  const now = Math.floor(Date.now() / 1000);
  const sessionPayload = {
    ...claims,
    rtk: result.refresh_token ?? "",
    rtkexp: now + REFRESH_INTERVAL,
    ssnexp: now + SESSION_EXPIRY,
  };

  // Sign and set the session cookie
  const sessionJwt = await sign(
    sessionPayload,
    getEnvVar().oauth.google.auth_secret,
  );
  setCookie(c, "auth-token", sessionJwt, {
    path: "/",
    domain: getCookieDomain(),
    httpOnly: true,
    secure: getEnvVar().env !== "development",
  });

  // Redirect to frontend
  return c.redirect(getEnvVar().web_base_url);
});

// Set the claims hook globally for silent token refreshes.
googleRouter.use("*", async (c, next) => {
  c.set("oidcClaimsHook", oidcClaimsHook);
  await next();
});

googleRouter.use("*", oidcAuthMiddleware());

// Get the authenticated user's info from the OIDC session.
// The frontend should call this after login to get user data.
googleRouter.get("/", async (c) => {
  const auth = await getAuth(c);
  if (!auth) {
    return c.json({ error: "Not authenticated" }, 401);
  }

  // Persist user to DB on first access
  // const dbUser = await findOrCreateUser({
  //   email: auth.email as string,
  //   name: (auth.name as string) || null,
  //   avatarUrl: (auth.picture as string) || null,
  //   provider: "google",
  //   providerUserId: auth.sub as string,
  // });

  return c.redirect(getEnvVar().web_base_url);
});

export default googleRouter;
