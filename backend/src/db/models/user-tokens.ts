import { index, text, pgTable, serial, varchar, timestamp, unique } from 'drizzle-orm/pg-core'
import users from "./users"
import user_devices from './user-devices'

const user_tokens = pgTable('user_tokens', {
  id: serial('id').primaryKey(),
  user_id: serial('user_id').references(() => users.id).notNull(),
  device_id: serial('device_id').references(() => user_devices.id).notNull(),
  provider: varchar('provider', { length: 50 }).notNull(),
  access_token: text('access_token'),
  refresh_token: text('refresh_token'),
  token_expires_at: timestamp('token_expires_at'),
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at').defaultNow(),
}, (table) => ([
  unique("user-device-provider-unique").on(table.user_id, table.device_id, table.provider),
  index("provider-index").on(table.provider),
]))

export default user_tokens
