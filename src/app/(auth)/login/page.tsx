"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 justify-center mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-900 text-white font-display font-bold text-xl">
              B
            </div>
            <span className="text-xl font-bold text-brand-900 font-display">BRC STAR</span>
          </Link>
          <h1 className="text-2xl font-display font-bold text-brand-900">
            Sign in to your account
          </h1>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Access your client portal
          </p>
        </div>

        {state?.message && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg">
            {state.message}
          </div>
        )}

        <form action={formAction} className="space-y-5">
          <Input
            label="Email Address"
            type="email"
            name="email"
            id="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            name="password"
            id="password"
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />

          <div className="flex items-center justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-brand-600 hover:text-brand-900 transition-colors"
            >
              Forgot your password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            isLoading={isPending}
            disabled={isPending}
          >
            Sign In
          </Button>
        </form>

        <p className="text-center text-sm text-[var(--muted-foreground)]">
          New client?{" "}
          <Link href="/contact" className="text-brand-600 hover:text-brand-900 font-medium">
            Contact us to get started
          </Link>
        </p>
      </div>
    </div>
  );
}

