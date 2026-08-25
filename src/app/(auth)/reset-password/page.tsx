"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { resetPasswordAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function ResetPasswordPage() {
  const [state, formAction, isPending] = useActionState(resetPasswordAction, null);
  const [token, setToken] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("token");
    if (tokenParam) {
      setToken(tokenParam);
    }
  }, []);

  return (
    <Card className="p-8 shadow-lg w-full">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-brand-900 mb-2">Reset Password</h1>
        <p className="text-sm text-gray-500">Enter your new password</p>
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
          <input type="hidden" name="token" value={token} />
          
          <div>
            <Input 
              id="password" 
              name="password" 
              type="password" 
              label="New Password" 
              required 
              error={state?.errors?.password?.[0]}
            />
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

          <Button type="submit" className="w-full" disabled={isPending || !token}>
            {isPending ? "Updating..." : "Reset Password"}
          </Button>
        </form>
      )}
    </Card>
  );
}
