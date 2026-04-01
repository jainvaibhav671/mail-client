import { index, pgTable, serial, varchar, timestamp } from 'drizzle-orm/pg-core'

const users = pgTable('users', {
    id: serial('id').primaryKey(),
    email: varchar('email', { length: 255 }).notNull(),
    name: varchar('name', { length: 255 }),
    avatar_url: varchar('avatar_url', { length: 512 }),
    created_at: timestamp('created_at').defaultNow(),
    updated_at: timestamp('updated_at').defaultNow(),
}, (t) => [
    index("email-index").on(t.email)
])

export default users
