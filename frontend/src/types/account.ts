import type { Icon } from "@tabler/icons-react";

export type AccountType = "gmail" | "google-chat" | "outlook" | "teams";
export type AccountCategory = "mail" | "chat";

export interface Account {
  id: string;
  label: string;
  email: string;
  type: AccountType;
  category: AccountCategory;
  icon: Icon;
  avatarColor: string;
  initials: string;
}

export interface Email {
  id: number;
  sender: string;
  email: string;
  subject: string;
  preview: string;
  date: string;
  unread: boolean;
  body: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
  reactions?: Reaction[];
  replyTo?: {
    senderName: string;
    content: string;
  };
}

export interface Reaction {
  emoji: string;
  count: number;
  reacted: boolean;
}

export interface ChatConversation {
  id: string;
  name: string;
  isGroup: boolean;
  avatarColor: string;
  initials: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  online?: boolean;
  typing?: boolean;
  messages: ChatMessage[];
  members?: string[];
}
