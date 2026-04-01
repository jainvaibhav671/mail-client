import { index, pgTable, serial, varchar, timestamp, unique } from 'drizzle-orm/pg-core'
import users from "./users"
import { DeviceTypeEnum } from './enums'

const user_devices = pgTable('user_devices', {
  id: serial('id').primaryKey(),
  user_id: serial('user_id').references(() => users.id).notNull(),
  device_name: varchar('device_name', { length: 255 }),   // e.g., "Chrome on MacBook"
  device_fingerprint: varchar('device_fingerprint', { length: 255 }).notNull(), // unique per device
  device_type: DeviceTypeEnum().notNull(),
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at').defaultNow(),
}, (table) => ([
  unique("user-device-unique").on(table.user_id, table.device_fingerprint),
  index("device-fingerprint-index").on(table.device_fingerprint),
]))

export default user_devices
