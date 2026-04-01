"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { AccountSwitcher } from "@/components/account-switcher";
import { useAccount } from "@/context/account-context";
import { gmailEmails, outlookEmails } from "@/data/emails";
import type { Email } from "@/types/account";
import {
  IconArchive,
  IconArrowBackUp,
  IconArrowForwardUp,
  IconDots,
  IconTrash,
} from "@tabler/icons-react";

const avatarColors = [
  "bg-primary/15 text-primary",
  "bg-chart-1/15 text-chart-1",
  "bg-chart-2/15 text-chart-2",
  "bg-chart-3/15 text-chart-3",
  "bg-chart-4/15 text-chart-4",
  "bg-chart-5/15 text-chart-5",
];

function getEmailsForAccount(accountType: string): Email[] {
  switch (accountType) {
    case "gmail":
      return gmailEmails;
    case "outlook":
      return outlookEmails;
    default:
      return gmailEmails;
  }
}

export function MailView() {
  const { activeAccount } = useAccount();
  const emails = getEmailsForAccount(activeAccount.type);
  const [selectedEmail] = emails;

  return (
    <div className="flex-1 flex overflow-hidden">
      <aside className="w-[340px] border-r border-border/60 flex flex-col bg-sidebar">
        <div className="px-2 pt-2">
          <AccountSwitcher />
        </div>
        <Separator className="mt-2" />
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-sm font-semibold">Inbox</h1>
          <Badge variant="secondary" className="text-caption font-medium">
            {emails.filter((e) => e.unread).length} new
          </Badge>
        </div>
        <Separator />
        <div className="flex-1 overflow-y-auto">
          {emails.map((email, i) => (
            <div
              key={email.id}
              className={`group px-4 py-3 border-b border-border/40 cursor-pointer transition-colors duration-150 hover:bg-accent/5 ${
                email.id === selectedEmail.id
                  ? "bg-accent/8 border-l-2 border-l-primary"
                  : "border-l-2 border-l-transparent"
              }`}
            >
              <div className="flex gap-3">
                <Avatar size="sm" className="mt-0.5 shrink-0">
                  <AvatarFallback className={avatarColors[i % avatarColors.length]}>
                    {email.sender.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span
                      className={`text-xs ${email.unread ? "font-semibold" : "font-medium text-muted-foreground"}`}
                    >
                      {email.sender}
                    </span>
                    <span className="text-caption text-muted-foreground">{email.date}</span>
                  </div>
                  <div className="flex justify-between items-center mb-0.5">
                    <span
                      className={`text-xs truncate ${email.unread ? "font-medium" : "text-muted-foreground"}`}
                    >
                      {email.subject}
                    </span>
                    {email.unread && (
                      <span className="ml-2 size-1.5 rounded-full bg-primary shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate leading-snug">{email.preview}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden bg-background">
        <div className="px-6 py-4 border-b border-border/60">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold tracking-tight">{selectedEmail.subject}</h2>
            <div className="flex items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm">
                    <IconArrowBackUp className="size-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Reply</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm">
                    <IconArrowForwardUp className="size-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Forward</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm">
                    <IconArchive className="size-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Archive</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm">
                    <IconTrash className="size-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Delete</TooltipContent>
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
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary/15 text-primary text-xs font-medium">
                {selectedEmail.sender.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{selectedEmail.sender}</div>
              <div className="text-xs text-muted-foreground">{selectedEmail.email}</div>
            </div>
            <span className="text-xs text-muted-foreground">{selectedEmail.date}</span>
          </div>
        </div>
        <div className="flex-1 px-6 py-5 overflow-y-auto">
          <div className="max-w-2xl text-base leading-relaxed text-foreground whitespace-pre-wrap">
            {selectedEmail.body}
          </div>
        </div>
      </main>
    </div>
  );
}
