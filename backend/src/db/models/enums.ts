import { pgEnum } from 'drizzle-orm/pg-core'

// Define a provider enum
export const ProviderEnum = pgEnum('provider_enum', ['google', 'github'])

// Optional: device type enum
export const DeviceTypeEnum = pgEnum('device_type_enum', [
    'web',
    'desktop',
    'mobile',
    'tablet'
])

// Email Accounts (Gmail, Outlook, IMAP, etc.)
export const EmailProviderEnum = pgEnum("email_provider_enum", 
    ["gmail", "outlook", "yahoo", "imap"]
)
