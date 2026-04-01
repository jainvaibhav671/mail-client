import { pgTable, serial, boolean, varchar, text, timestamp, unique, pgEnum } from "drizzle-orm/pg-core"
import { email_accounts } from "./email-accounts"

// 6. Threads
export const threads = pgTable("threads", {
    id: serial("id").primaryKey(),
    account_id: serial("account_id").references(() => email_accounts.id).notNull(),
    provider_thread_id: varchar("provider_thread_id", { length: 255 }), // Gmail/Outlook threadId
    subject: varchar("subject", { length: 500 }),
    last_message_at: timestamp("last_message_at"),
    created_at: timestamp("created_at").defaultNow(),
})

// 7. Emails (messages)
export const emails = pgTable("emails", {
    id: serial("id").primaryKey(),
    account_id: serial("account_id").references(() => email_accounts.id).notNull(),
    thread_id: serial("thread_id").references(() => threads.id).notNull(),

    provider_message_id: varchar("provider_message_id", { length: 255 }).notNull(),
    subject: text("subject"),
    sender: varchar("sender", { length: 512 }),
    recipients_to: text("recipients_to"),
    recipients_cc: text("recipients_cc"),
    recipients_bcc: text("recipients_bcc"),

    snippet: text("snippet"),
    body_plain: text("body_plain"),
    body_html: text("body_html"),

    date: timestamp("date"),
    is_read: boolean("is_read").default(false),
    is_starred: boolean("is_starred").default(false),

    created_at: timestamp("created_at").defaultNow(),
    updated_at: timestamp("updated_at").defaultNow(),
}, (t) => ([
    unique("unique-message").on(t.account_id, t.provider_message_id),
]))

