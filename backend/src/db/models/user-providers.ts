import { index, pgTable, serial, varchar, timestamp, unique } from 'drizzle-orm/pg-core'
import users from "./users"
import { ProviderEnum } from './enums'

const user_providers = pgTable('user_providers', {
  id: serial('id').primaryKey(),
  user_id: serial('user_id').references(() => users.id).notNull(),
  provider: ProviderEnum().notNull(),
  provider_user_id: varchar('provider_user_id', { length: 255 }).notNull(), // sub/id from provider
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at').defaultNow(),
}, (table) => [
  unique("user-provider-id-unique").on(table.user_id, table.provider_user_id),
  index('provider_index').on(table.provider),
])

export default user_providers
