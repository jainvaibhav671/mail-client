"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  IconMail,
  IconInbox,
  IconShieldCheck,
  IconBolt,
} from "@tabler/icons-react";
import { useEffect, useMemo } from "react";
import axios from "axios";

export default function Home() {
  const api_url = useMemo(() => process.env.NEXT_PUBLIC_API_URL, []);

  useEffect(() => {
    axios.get(`${api_url}/api/v1/auth/google`);
  }, [api_url]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border/60 backdrop-blur-sm sticky top-0 z-10 bg-background/80">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight"
        >
          <div className="flex items-center justify-center size-8 rounded-lg bg-primary text-primary-foreground">
            <IconMail className="size-4" />
          </div>
          MailBox
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="lg" asChild>
            <Link href="/signin">Sign In</Link>
          </Button>
          <Button size="lg" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-28 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/50 px-4 py-1.5 text-xs text-muted-foreground mb-8">
          <IconBolt className="size-3.5 text-primary" />
          Simple, fast, and beautiful email
        </div>

        <h1 className="text-5xl font-bold tracking-tight mb-5 max-w-2xl leading-tight">
          Your emails, <span className="text-primary">organized.</span>
        </h1>

        <p className="text-base text-muted-foreground max-w-lg mb-10 leading-relaxed">
          A simple and elegant email client that helps you manage your inbox
          with ease. Focus on what matters.
        </p>

        <div className="flex items-center gap-3">
          <Button size="lg" className="h-10 px-6 text-sm rounded-lg" asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-10 px-6 text-sm rounded-lg"
            asChild
          >
            <Link href="/signin">I have an account</Link>
          </Button>
        </div>

        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border/60 bg-card p-6 shadow-warm transition-shadow hover:shadow-warm-md">
            <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary">
              <IconInbox className="size-5" />
            </div>
            <h3 className="text-sm font-semibold">Smart Inbox</h3>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              Automatically organizes your emails so you see what matters first.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-xl border border-border/60 bg-card p-6 shadow-warm transition-shadow hover:shadow-warm-md">
            <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary">
              <IconBolt className="size-5" />
            </div>
            <h3 className="text-sm font-semibold">Lightning Fast</h3>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              Built for speed. Search, navigate, and compose in milliseconds.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-xl border border-border/60 bg-card p-6 shadow-warm transition-shadow hover:shadow-warm-md">
            <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary">
              <IconShieldCheck className="size-5" />
            </div>
            <h3 className="text-sm font-semibold">Secure & Private</h3>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              Your data stays yours. End-to-end encryption keeps your emails
              safe.
            </p>
          </div>
        </div>
      </main>

      <Separator />
      <footer className="px-6 py-5 text-center text-sm text-muted-foreground">
        &copy; 2026 MailBox. All rights reserved.
      </footer>
    </div>
  );
}
