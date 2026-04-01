"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { AccountProvider, useAccount } from "@/context/account-context";
import { MailView } from "@/components/mail-view";
import { ChatView } from "@/components/chat-view";
import { IconSearch, IconPencil, IconMail } from "@tabler/icons-react";

function MailPageContent() {
  const { activeAccount } = useAccount();

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="h-14 border-b border-border/60 flex items-center px-4 gap-3 shrink-0">
        <Link href="/mail" className="flex items-center gap-2 text-base font-semibold tracking-tight">
          <div className="flex items-center justify-center size-7 rounded-md bg-primary text-primary-foreground">
            <IconMail className="size-3.5" />
          </div>
          MailBox
        </Link>

        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <Input
              type="search"
              placeholder={
                activeAccount.category === "mail" ? "Search emails..." : "Search conversations..."
              }
              className="h-8 pl-8 bg-muted/50"
            />
          </div>
        </div>

        <div className="flex items-center gap-1">
          {activeAccount.category === "mail" && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon-sm">
                  <IconPencil className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Compose</TooltipContent>
            </Tooltip>
          )}

          <Tooltip>
            <TooltipTrigger asChild>
              <Link href="/user">
                <Avatar size="sm">
                  <AvatarFallback className="bg-primary/15 text-primary text-xs">
                    {activeAccount.initials}
                  </AvatarFallback>
                </Avatar>
              </Link>
            </TooltipTrigger>
            <TooltipContent>Settings</TooltipContent>
          </Tooltip>
        </div>
      </header>

      {activeAccount.category === "mail" ? <MailView /> : <ChatView />}
    </div>
  );
}

export default function MailPage() {
  return (
    <AccountProvider>
      <MailPageContent />
    </AccountProvider>
  );
}
