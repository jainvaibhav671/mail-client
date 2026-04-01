import { pgTable, serial, varchar, text, timestamp, unique, pgEnum } from "drizzle-orm/pg-core"
import { EmailProviderEnum } from "./enums"
import users from "./users"

export const email_accounts = pgTable("email_accounts", {
    id: serial("id").primaryKey(),
    user_id: serial("user_id").references(() => users.id).notNull(),
    provider: EmailProviderEnum().notNull(),
    email_address: varchar("email_address", { length: 255 }).notNull(),

    // OAuth-based
    access_token: text("access_token"),
    refresh_token: text("refresh_token"),
    token_expires_at: timestamp("token_expires_at"),

    // IMAP-based
    imap_host: varchar("imap_host", { length: 255 }),
    imap_port: varchar("imap_port", { length: 10 }),
    imap_username: varchar("imap_username", { length: 255 }),
    imap_password_enc: text("imap_password_enc"),

    created_at: timestamp("created_at").defaultNow(),
    updated_at: timestamp("updated_at").defaultNow(),
}, (t) => ([
    unique("unique_user_email").on(t.user_id, t.email_address),
]))
