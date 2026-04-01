import {
  IconBrandGoogle,
  IconBrandWindows,
  IconMessageCircle,
  IconUsers,
} from "@tabler/icons-react";
import type { Account } from "@/types/account";

export const accounts: Account[] = [
  {
    id: "gmail-1",
    label: "Gmail",
    email: "john.doe@gmail.com",
    type: "gmail",
    category: "mail",
    icon: IconBrandGoogle,
    avatarColor: "bg-red-500/15 text-red-600",
    initials: "JD",
  },
  {
    id: "outlook-1",
    label: "Outlook",
    email: "john.doe@outlook.com",
    type: "outlook",
    category: "mail",
    icon: IconBrandWindows,
    avatarColor: "bg-blue-500/15 text-blue-600",
    initials: "JD",
  },
  {
    id: "gchat-1",
    label: "Google Chat",
    email: "john.doe@gmail.com",
    type: "google-chat",
    category: "chat",
    icon: IconMessageCircle,
    avatarColor: "bg-emerald-500/15 text-emerald-600",
    initials: "JD",
  },
  {
    id: "teams-1",
    label: "Teams",
    email: "john.doe@company.com",
    type: "teams",
    category: "chat",
    icon: IconUsers,
    avatarColor: "bg-violet-500/15 text-violet-600",
    initials: "JD",
  },
];
