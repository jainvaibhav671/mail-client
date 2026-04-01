"use client";

import { useAccount } from "@/context/account-context";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IconCheck, IconChevronDown, IconPlus } from "@tabler/icons-react";

export function AccountSwitcher() {
  const { accounts, activeAccount, setActiveAccount } = useAccount();

  const mailAccounts = accounts.filter((a) => a.category === "mail");
  const chatAccounts = accounts.filter((a) => a.category === "chat");
  const Icon = activeAccount.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg text-left transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Avatar size="sm">
            <AvatarFallback className={activeAccount.avatarColor}>
              <Icon className="size-3" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold truncate">{activeAccount.label}</div>
            <div className="text-caption text-muted-foreground truncate">
              {activeAccount.email}
            </div>
          </div>
          <IconChevronDown className="size-3.5 text-muted-foreground shrink-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[280px]">
        <DropdownMenuLabel className="text-caption uppercase tracking-wider text-muted-foreground font-medium">
          Mail
        </DropdownMenuLabel>
        <DropdownMenuGroup>
          {mailAccounts.map((account) => {
            const AccountIcon = account.icon;
            return (
              <DropdownMenuItem
                key={account.id}
                onSelect={() => setActiveAccount(account)}
                className="flex items-center gap-2.5 py-2 cursor-pointer"
              >
                <Avatar size="sm">
                  <AvatarFallback className={account.avatarColor}>
                    <AccountIcon className="size-3" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium">{account.label}</div>
                  <div className="text-caption text-muted-foreground truncate">
                    {account.email}
                  </div>
                </div>
                {activeAccount.id === account.id && (
                  <IconCheck className="size-3.5 text-primary shrink-0" />
                )}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-caption uppercase tracking-wider text-muted-foreground font-medium">
          Chat
        </DropdownMenuLabel>
        <DropdownMenuGroup>
          {chatAccounts.map((account) => {
            const AccountIcon = account.icon;
            return (
              <DropdownMenuItem
                key={account.id}
                onSelect={() => setActiveAccount(account)}
                className="flex items-center gap-2.5 py-2 cursor-pointer"
              >
                <Avatar size="sm">
                  <AvatarFallback className={account.avatarColor}>
                    <AccountIcon className="size-3" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium">{account.label}</div>
                  <div className="text-caption text-muted-foreground truncate">
                    {account.email}
                  </div>
                </div>
                {activeAccount.id === account.id && (
                  <IconCheck className="size-3.5 text-primary shrink-0" />
                )}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="flex items-center gap-2.5 py-2 text-muted-foreground cursor-pointer">
          <div className="flex items-center justify-center size-6 rounded-full border border-dashed border-border">
            <IconPlus className="size-3" />
          </div>
          <span className="text-xs">Add account</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
