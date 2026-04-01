import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { IconArrowLeft, IconUser, IconLink, IconSettings, IconAlertTriangle } from "@tabler/icons-react";

const navItems = [
  { href: "/user/profile", label: "Profile", icon: IconUser },
  { href: "/user/linked-accounts", label: "Linked Accounts", icon: IconLink },
  { href: "/user/settings", label: "Settings", icon: IconSettings },
  { href: "/user/danger", label: "Danger", icon: IconAlertTriangle },
];

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="h-14 border-b border-border/60 flex items-center px-4 gap-3 shrink-0">
        <Link
          href="/mail"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
        >
          <IconArrowLeft className="size-3.5" />
          Back to Mail
        </Link>
        <Separator orientation="vertical" className="h-5" />
        <span className="text-sm font-semibold">Settings</span>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-[240px] border-r border-border/60 p-3 bg-sidebar">
          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-colors duration-150"
                >
                  <Icon className="size-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}
