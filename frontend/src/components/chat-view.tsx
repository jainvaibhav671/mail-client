"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { AccountSwitcher } from "@/components/account-switcher";
import { useAccount } from "@/context/account-context";
import { googleChatConversations, teamsConversations } from "@/data/chats";
import type { ChatConversation, ChatMessage } from "@/types/account";
import {
  IconDots,
  IconMoodSmile,
  IconPaperclip,
  IconPhone,
  IconSearch,
  IconSend2,
  IconVideo,
  IconUsers,
  IconPointFilled,
  IconCornerDownRight,
} from "@tabler/icons-react";

function getConversationsForAccount(accountType: string): ChatConversation[] {
  switch (accountType) {
    case "google-chat":
      return googleChatConversations;
    case "teams":
      return teamsConversations;
    default:
      return googleChatConversations;
  }
}

function MessageBubble({ message }: { message: ChatMessage }) {
  return (
    <div className={`flex gap-2.5 ${message.isOwn ? "flex-row-reverse" : ""}`}>
      {!message.isOwn && (
        <Avatar size="sm" className="mt-0.5 shrink-0">
          <AvatarFallback className="bg-muted text-muted-foreground text-caption">
            {message.senderName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </AvatarFallback>
        </Avatar>
      )}
      <div className={`max-w-[70%] min-w-0 ${message.isOwn ? "items-end" : ""}`}>
        {!message.isOwn && (
          <div className="text-caption font-medium text-muted-foreground mb-0.5 px-1">
            {message.senderName}
          </div>
        )}

        {message.replyTo && (
          <div className="flex items-start gap-1.5 mb-1 px-1">
            <IconCornerDownRight className="size-3 text-muted-foreground shrink-0 mt-0.5" />
            <div className="text-caption text-muted-foreground bg-muted/50 rounded px-2 py-1 border-l-2 border-primary/30">
              <span className="font-medium">{message.replyTo.senderName}: </span>
              <span className="line-clamp-1">{message.replyTo.content}</span>
            </div>
          </div>
        )}

        <div
          className={`rounded-2xl px-3 py-2 text-sm leading-relaxed ${
            message.isOwn
              ? "bg-primary text-primary-foreground rounded-br-md"
              : "bg-muted/70 text-foreground rounded-bl-md"
          }`}
        >
          <span className="whitespace-pre-wrap">{message.content}</span>
        </div>

        <div
          className={`flex items-center gap-2 mt-0.5 px-1 ${message.isOwn ? "justify-end" : ""}`}
        >
          <span className="text-caption text-muted-foreground">{message.timestamp}</span>
        </div>

        {message.reactions && message.reactions.length > 0 && (
          <div className={`flex gap-1 mt-1 ${message.isOwn ? "justify-end" : ""}`}>
            {message.reactions.map((reaction) => (
              <button
                type="button"
                key={reaction.emoji}
                className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-caption border transition-colors ${
                  reaction.reacted
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "bg-muted/50 border-border/60 text-muted-foreground hover:bg-muted"
                }`}
              >
                <span>{reaction.emoji}</span>
                <span>{reaction.count}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ConversationItem({
  conversation,
  isActive,
  onSelect,
}: {
  conversation: ChatConversation;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors duration-150 hover:bg-accent/5 ${
        isActive ? "bg-accent/8 border-l-2 border-l-primary" : "border-l-2 border-l-transparent"
      }`}
    >
      <div className="relative shrink-0">
        <Avatar size="sm">
          <AvatarFallback className={conversation.avatarColor}>
            {conversation.isGroup ? (
              <IconUsers className="size-3" />
            ) : (
              <span className="text-caption">{conversation.initials}</span>
            )}
          </AvatarFallback>
        </Avatar>
        {!conversation.isGroup && conversation.online && (
          <IconPointFilled className="absolute -bottom-0.5 -right-0.5 size-3.5 text-emerald-500" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-0.5">
          <span
            className={`text-xs truncate ${conversation.unreadCount > 0 ? "font-semibold" : "font-medium text-muted-foreground"}`}
          >
            {conversation.name}
          </span>
          <span className="text-caption text-muted-foreground shrink-0 ml-2">
            {conversation.lastMessageTime}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <p
            className={`text-xs truncate ${conversation.unreadCount > 0 ? "text-foreground/80" : "text-muted-foreground"}`}
          >
            {conversation.typing ? (
              <span className="text-primary italic">typing...</span>
            ) : (
              conversation.lastMessage
            )}
          </p>
          {conversation.unreadCount > 0 && (
            <Badge className="text-caption h-4 min-w-4 px-1 shrink-0 ml-2">
              {conversation.unreadCount}
            </Badge>
          )}
        </div>
      </div>
    </button>
  );
}

export function ChatView() {
  const { activeAccount } = useAccount();
  const conversations = getConversationsForAccount(activeAccount.type);
  const [activeConversationId, setActiveConversationId] = useState<string>(conversations[0]?.id);

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? conversations[0];

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Conversation list sidebar */}
      <aside className="w-[340px] border-r border-border/60 flex flex-col bg-sidebar">
        <div className="px-2 pt-2">
          <AccountSwitcher />
        </div>
        <Separator className="mt-2" />
        <div className="px-3 py-2.5">
          <div className="relative">
            <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search conversations..."
              className="h-7 pl-7 text-xs bg-muted/50"
            />
          </div>
        </div>
        <Separator />
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              isActive={conversation.id === activeConversation.id}
              onSelect={() => setActiveConversationId(conversation.id)}
            />
          ))}
        </div>
      </aside>

      {/* Chat thread */}
      <main className="flex-1 flex flex-col overflow-hidden bg-background">
        {/* Chat header */}
        <div className="h-14 px-4 border-b border-border/60 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Avatar size="sm">
                <AvatarFallback className={activeConversation.avatarColor}>
                  {activeConversation.isGroup ? (
                    <IconUsers className="size-3" />
                  ) : (
                    <span className="text-caption">{activeConversation.initials}</span>
                  )}
                </AvatarFallback>
              </Avatar>
              {!activeConversation.isGroup && activeConversation.online && (
                <IconPointFilled className="absolute -bottom-0.5 -right-0.5 size-3.5 text-emerald-500" />
              )}
            </div>
            <div>
              <div className="text-sm font-semibold">{activeConversation.name}</div>
              <div className="text-xs text-muted-foreground">
                {activeConversation.isGroup ? (
                  <span>{activeConversation.members?.join(", ")}</span>
                ) : activeConversation.typing ? (
                  <span className="text-primary">typing...</span>
                ) : activeConversation.online ? (
                  "Online"
                ) : (
                  "Offline"
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon-sm">
                  <IconPhone className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Voice call</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon-sm">
                  <IconVideo className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Video call</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon-sm">
                  <IconDots className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>More</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="max-w-3xl mx-auto space-y-4">
            {activeConversation.messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {activeConversation.typing && (
              <div className="flex gap-2.5">
                <Avatar size="sm" className="mt-0.5 shrink-0">
                  <AvatarFallback className="bg-muted text-muted-foreground text-caption">
                    {activeConversation.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-caption font-medium text-muted-foreground mb-0.5 px-1">
                    {activeConversation.name}
                  </div>
                  <div className="rounded-2xl rounded-bl-md bg-muted/70 px-3 py-2">
                    <div className="flex gap-1 items-center h-4">
                      <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:0ms]" />
                      <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:150ms]" />
                      <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Message input */}
        <div className="border-t border-border/60 px-4 py-3 shrink-0">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-end gap-2">
              <div className="flex-1 relative">
                <Input
                  placeholder={`Message ${activeConversation.name}...`}
                  className="h-10 pr-20 bg-muted/30 text-sm"
                />
                <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon-xs" className="text-muted-foreground">
                        <IconMoodSmile className="size-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Emoji</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon-xs" className="text-muted-foreground">
                        <IconPaperclip className="size-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Attach file</TooltipContent>
                  </Tooltip>
                </div>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="icon" className="shrink-0 size-10">
                    <IconSend2 className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Send message</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
