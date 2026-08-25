"use client";

import { useActionState } from "react";
import Link from "next/link";
import { forgotPasswordAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function ForgotPasswordPage() {
  const [state, formAction, isPending] = useActionState(forgotPasswordAction, null);

  return (
    <Card className="p-8 shadow-lg w-full">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-brand-900 mb-2">Forgot Password</h1>
        <p className="text-sm text-gray-500">Enter your email to receive a reset link</p>
      </div>

      {state?.success ? (
        <div className="text-center space-y-6">
          <div className="text-green-600 bg-green-50 p-4 rounded-md font-medium">
            {state.message}
          </div>
          <Link href="/login" className="text-brand-900 font-medium hover:underline block">
            Return to Sign In
          </Link>
        </div>
      ) : (
        <form action={formAction} className="space-y-6">
          <div>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              label="Email Address" 
              required 
              error={state?.errors?.email?.[0]}
            />
          </div>

          {state?.message && !state.errors && (
            <div className="text-red-500 text-sm font-medium text-center">
              {state.message}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Sending link..." : "Send Reset Link"}
          </Button>

          <div className="mt-6 text-center text-sm">
            <Link href="/login" className="text-brand-900 font-medium hover:underline">
              Back to Sign In
            </Link>
          </div>
        </form>
      )}
    </Card>
  );
}
