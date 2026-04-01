"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Account } from "@/types/account";
import { accounts as allAccounts } from "@/data/accounts";

interface AccountContextValue {
  accounts: Account[];
  activeAccount: Account;
  setActiveAccount: (account: Account) => void;
}

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [activeAccount, setActiveAccount] = useState<Account>(allAccounts[0]);

  return (
    <AccountContext value={{ accounts: allAccounts, activeAccount, setActiveAccount }}>
      {children}
    </AccountContext>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error("useAccount must be used within an AccountProvider");
  }
  return context;
}
