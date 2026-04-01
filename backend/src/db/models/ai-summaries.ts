import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core"
import { emails, threads } from "./threads"

// 8. Email Summaries
export const email_summaries = pgTable("email_summaries", {
    id: serial("id").primaryKey(),
    email_id: serial("email_id").references(() => emails.id).notNull(),
    summary: text("summary").notNull(),
    created_at: timestamp("created_at").defaultNow(),
})

// 9. Email Categories
export const email_categories = pgTable("email_categories", {
    id: serial("id").primaryKey(),
    email_id: serial("email_id").references(() => emails.id).notNull(),
    category: varchar("category", { length: 255 }).notNull(), // e.g. "work", "personal", "spam"
    created_at: timestamp("created_at").defaultNow(),
})

// 10. Optional: Thread Summaries
export const thread_summaries = pgTable("thread_summaries", {
    id: serial("id").primaryKey(),
    thread_id: serial("thread_id").references(() => threads.id).notNull(),
    summary: text("summary").notNull(),
    created_at: timestamp("created_at").defaultNow(),
})

