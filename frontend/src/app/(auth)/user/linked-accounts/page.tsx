import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { IconBrandGoogle, IconBrandWindows } from "@tabler/icons-react";

const accounts = [
  { id: 1, email: "john@gmail.com", provider: "Google", connected: true, icon: IconBrandGoogle },
  { id: 2, email: "john@outlook.com", provider: "Microsoft", connected: false, icon: IconBrandWindows },
];

export default function LinkedAccountsPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-lg font-semibold tracking-tight">Linked Accounts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Connect your email providers to manage all your inboxes in one place
        </p>
      </div>

      <Card className="shadow-warm">
        <CardHeader>
          <CardTitle>Email Providers</CardTitle>
          <CardDescription>Manage your connected email accounts</CardDescription>
        </CardHeader>
        <Separator />
        <CardContent className="space-y-3">
          {accounts.map((account) => {
            const Icon = account.icon;
            return (
              <div
                key={account.id}
                className="flex items-center justify-between rounded-lg border border-border/60 p-4 transition-colors hover:bg-muted/30"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center size-9 rounded-lg bg-muted">
                    <Icon className="size-4 text-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{account.provider}</div>
                    <div className="text-xs text-muted-foreground">{account.email}</div>
                  </div>
                </div>
                {account.connected ? (
                  <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 dark:text-emerald-400 dark:border-emerald-800 dark:bg-emerald-950/30">
                    Connected
                  </Badge>
                ) : (
                  <Button variant="outline" size="sm">
                    Connect
                  </Button>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
