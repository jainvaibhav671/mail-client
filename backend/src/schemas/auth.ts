import * as z from "zod";

export const LoginRequestSchema = z.object({
  provider: z.enum(["google", "github"]),
});

export const UserResponseSchema = z.object({
  id: z.number(),
  email: z.string(),
  name: z.string().nullable(),
  avatar_url: z.string().nullable(),
  created_at: z.date().nullable(),
  updated_at: z.date().nullable(),
});

export const SessionResponseSchema = z.object({
  user: UserResponseSchema,
  session: z.object({
    email: z.string(),
    sub: z.string(),
  }),
});

export const LogoutRequestSchema = z.object({});
