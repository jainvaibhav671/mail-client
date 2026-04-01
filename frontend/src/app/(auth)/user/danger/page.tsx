"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogMedia,
} from "@/components/ui/alert-dialog";
import { IconLogout, IconTrash, IconAlertTriangle } from "@tabler/icons-react";

export default function DangerPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  const handleDelete = () => {
    router.push("/");
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight">Danger Zone</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Irreversible and destructive actions
        </p>
      </div>

      <Card className="shadow-warm border-amber-200 dark:border-amber-800/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconLogout className="size-3.5" />
            Log out
          </CardTitle>
          <CardDescription>Log out of your account on this device</CardDescription>
        </CardHeader>
        <Separator />
        <CardContent>
          <Button variant="outline" onClick={handleLogout}>
            <IconLogout className="size-3.5" />
            Log Out
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-warm border-destructive/30 dark:border-destructive/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <IconTrash className="size-3.5" />
            Delete account
          </CardTitle>
          <CardDescription>
            Permanently delete your account and all associated data. This action cannot be undone.
          </CardDescription>
        </CardHeader>
        <Separator />
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <IconTrash className="size-3.5" />
                Delete Account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogMedia className="bg-destructive/10 text-destructive">
                  <IconAlertTriangle className="size-4" />
                </AlertDialogMedia>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your account and remove
                  all of your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={handleDelete}>
                  Delete Account
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
