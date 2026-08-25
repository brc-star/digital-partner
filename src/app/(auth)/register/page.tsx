"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerAction, null);

  return (
    <Card className="p-8 shadow-lg w-full max-w-lg mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-brand-900 mb-2">Create Account</h1>
        <p className="text-sm text-gray-500">Join BRC STAR platform</p>
      </div>

      <form action={formAction} className="space-y-4">
        <div>
          <Input 
            id="name" 
            name="name" 
            type="text" 
            label="Full Name" 
            required 
            error={state?.errors?.name?.[0]}
          />
        </div>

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

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Input 
              id="company" 
              name="company" 
              type="text" 
              label="Company (Optional)" 
              error={state?.errors?.company?.[0]}
            />
          </div>
          <div>
            <Input 
              id="phone" 
              name="phone" 
              type="tel" 
              label="Phone (Optional)" 
              error={state?.errors?.phone?.[0]}
            />
          </div>
        </div>
        
        <div>
          <Input 
            id="password" 
            name="password" 
            type="password" 
            label="Password" 
            required 
            error={state?.errors?.password?.[0]}
          />
          <p className="text-xs text-gray-500 mt-1">Must be at least 8 characters long</p>
        </div>

        <div>
          <Input 
            id="confirmPassword" 
            name="confirmPassword" 
            type="password" 
            label="Confirm Password" 
            required 
            error={state?.errors?.confirmPassword?.[0]}
          />
        </div>

        {state?.message && !state.errors && (
          <div className="text-red-500 text-sm font-medium text-center">
            {state.message}
          </div>
        )}

        <Button type="submit" className="w-full mt-6" disabled={isPending}>
          {isPending ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <div className="mt-6 text-center text-sm">
        <div className="text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-brand-900 font-medium hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </Card>
  );
}
