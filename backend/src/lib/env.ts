import * as z from "zod";

const envSchema = z
  .object({
    // Github OAuth creds
    GITHUB_OAUTH_CLIENT_ID: z.string(),
    GITHUB_OAUTH_SECRET: z.string(),
    GITHUB_REDIRECT_URI: z.string(),

    // Google OAuth Creds
    GOOGLE_OAUTH_CLIENT_ID: z.string(),
    GOOGLE_OAUTH_SECRET: z.string(),
    GOOGLE_AUTH_SECRET: z.string(),
    GOOGLE_REDIRECT_URI: z.string(),

    DATABASE_URI: z.string(),

    BASE_URL: z.url(),
    FRONTEND_BASE_URL: z.url(),
    ENV: z.enum(["development", "production", "staging", "testing"]),
  })
  .transform((env) => {
    const baseHostname = new URL(env.BASE_URL).hostname;
    const frontendHostname = new URL(env.FRONTEND_BASE_URL).hostname;

    return {
      base_url: env.BASE_URL,
      web_base_url: env.FRONTEND_BASE_URL,
      env: env.ENV,
      // Use the frontend hostname for cookies so they're accessible
      // across the frontend and backend when on the same domain.
      // Falls back to the backend hostname if they differ.
      cookie_domain: frontendHostname === baseHostname ? baseHostname : baseHostname,
      oauth: {
        google: {
          client_id: env.GOOGLE_OAUTH_CLIENT_ID,
          secret: env.GOOGLE_OAUTH_SECRET,
          auth_secret: env.GOOGLE_AUTH_SECRET,
          redirect_uri: env.GOOGLE_REDIRECT_URI,
        },
        github: {
          client_id: env.GITHUB_OAUTH_CLIENT_ID,
          secret: env.GITHUB_OAUTH_SECRET,
          redirect_uri: env.GITHUB_REDIRECT_URI,
        },
      },
      db: {
        uri: env.DATABASE_URI,
      },
    };
  });

type EnvConfig = z.infer<typeof envSchema>;

let _cachedEnv: EnvConfig | null = null;

export default function getEnvVar(): EnvConfig {
  if (_cachedEnv === null) {
    _cachedEnv = envSchema.parse(Bun.env);
  }
  return _cachedEnv;
}
