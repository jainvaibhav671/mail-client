"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { IconMail } from "@tabler/icons-react";
import axios from "axios";

export default function SignInPage() {
  const router = useRouter();
  const api_url = process.env.NEXT_PUBLIC_API_URL;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // router.push("/mail");

    axios.get(`${api_url}/api/v1/auth`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-background">
      <Link
        href="/"
        className="flex items-center gap-2 text-xl font-semibold tracking-tight mb-8"
      >
        <div className="flex items-center justify-center size-8 rounded-lg bg-primary text-primary-foreground">
          <IconMail className="size-4" />
        </div>
        MailBox
      </Link>

      <Card className="w-full max-w-sm shadow-warm-md">
        <CardHeader className="text-center">
          <CardTitle className="text-lg">Welcome back</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="py-2 flex gap-2 justify-center">
            <a href={`${api_url}/api/v1/auth/google`}>
              <Button size="lg">Sign in with google</Button>
            </a>
            <a href={`${api_url}/api/v1/auth/github`}>
              <Button size="lg">Sign in with Github</Button>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                className="h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                placeholder="&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;"
                className="h-9"
              />
            </div>
            <Button type="submit" className="w-full h-9">
              Sign In
            </Button>
          </form>
          <p className="text-center mt-5 text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-primary hover:underline font-medium"
            >
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
