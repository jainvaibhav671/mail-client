import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-lg font-semibold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your personal information
        </p>
      </div>

      <Card className="shadow-warm">
        <CardHeader>
          <CardTitle>Personal Info</CardTitle>
          <CardDescription>Update your photo and personal details</CardDescription>
        </CardHeader>
        <Separator />
        <CardContent>
          <form className="space-y-6">
            <div className="flex items-center gap-5">
              <Avatar size="lg" className="size-16">
                <AvatarFallback className="bg-primary/15 text-primary text-lg font-medium">
                  U
                </AvatarFallback>
              </Avatar>
              <div>
                <Button type="button" variant="outline" size="sm">
                  Change avatar
                </Button>
                <p className="text-xs text-muted-foreground mt-1.5">
                  JPG, PNG or GIF. Max 2MB.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                defaultValue="John Doe"
                className="h-9 max-w-md"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                defaultValue="john@example.com"
                className="h-9 max-w-md"
              />
            </div>

            <Button type="submit" size="lg">
              Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
