import { eq, and } from "drizzle-orm";
import db from "@/db";
import users from "@/db/models/users";
import user_providers from "@/db/models/user-providers";
import user_tokens from "@/db/models/user-tokens";
import user_devices from "@/db/models/user-devices";

interface FindOrCreateUserParams {
  email: string;
  name: string | null;
  avatarUrl: string | null;
  provider: "google" | "github";
  providerUserId: string;
}

interface StoreTokenParams {
  userId: number;
  deviceId: number;
  provider: string;
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: Date | null;
}

/**
 * Finds an existing user by email or creates a new one.
 * Also ensures the provider link exists in user_providers.
 * Returns the user record.
 */
export async function findOrCreateUser(params: FindOrCreateUserParams) {
  const { email, name, avatarUrl, provider, providerUserId } = params;

  // Look up existing user by email
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  let user: typeof existing[0];

  if (existing.length > 0) {
    user = existing[0];

    // Update name/avatar if they were previously null
    if ((!user.name && name) || (!user.avatar_url && avatarUrl)) {
      const updated = await db
        .update(users)
        .set({
          name: user.name ?? name,
          avatar_url: user.avatar_url ?? avatarUrl,
          updated_at: new Date(),
        })
        .where(eq(users.id, user.id))
        .returning();
      user = updated[0];
    }
  } else {
    // Create new user
    const inserted = await db
      .insert(users)
      .values({
        email,
        name,
        avatar_url: avatarUrl,
      })
      .returning();
    user = inserted[0];
  }

  // Ensure provider link exists
  await db
    .insert(user_providers)
    .values({
      user_id: user.id,
      provider,
      provider_user_id: providerUserId,
    })
    .onConflictDoNothing({
      target: [user_providers.user_id, user_providers.provider_user_id],
    });

  return user;
}

/**
 * Gets or creates a device record for a user.
 * For web clients, uses a fingerprint derived from the user agent or a default.
 */
export async function getOrCreateDevice(
  userId: number,
  fingerprint: string,
  deviceName?: string,
) {
  const existing = await db
    .select()
    .from(user_devices)
    .where(
      and(
        eq(user_devices.user_id, userId),
        eq(user_devices.device_fingerprint, fingerprint),
      ),
    )
    .limit(1);

  if (existing.length > 0) {
    return existing[0];
  }

  const inserted = await db
    .insert(user_devices)
    .values({
      user_id: userId,
      device_fingerprint: fingerprint,
      device_name: deviceName ?? "Web Browser",
      device_type: "web",
    })
    .returning();

  return inserted[0];
}

/**
 * Stores or updates OAuth tokens for a user + device + provider combination.
 */
export async function storeTokens(params: StoreTokenParams) {
  const { userId, deviceId, provider, accessToken, refreshToken, expiresAt } =
    params;

  await db
    .insert(user_tokens)
    .values({
      user_id: userId,
      device_id: deviceId,
      provider,
      access_token: accessToken,
      refresh_token: refreshToken,
      token_expires_at: expiresAt,
    })
    .onConflictDoUpdate({
      target: [
        user_tokens.user_id,
        user_tokens.device_id,
        user_tokens.provider,
      ],
      set: {
        access_token: accessToken,
        refresh_token: refreshToken,
        token_expires_at: expiresAt,
        updated_at: new Date(),
      },
    });
}

/**
 * Retrieves a user by their ID.
 */
export async function getUserById(id: number) {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return result[0] ?? null;
}

/**
 * Retrieves a user by their email.
 */
export async function getUserByEmail(email: string) {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return result[0] ?? null;
}
