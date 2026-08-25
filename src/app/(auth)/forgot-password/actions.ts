"use server";

import { forgotPasswordSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import { sendPasswordResetEmail } from "@/lib/email";
import crypto from "crypto";

interface ActionState {
  errors?: Record<string, string[]>;
  message?: string;
  success?: boolean;
}

export async function forgotPasswordAction(prevState: ActionState | null, formData: FormData): Promise<ActionState> {
  const data = Object.fromEntries(formData.entries());
  
  const validatedFields = forgotPasswordSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Invalid email.",
    };
  }

  const { email } = validatedFields.data;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (user) {
      const token = crypto.randomBytes(32).toString("hex");
      const expires = new Date(Date.now() + 3600 * 1000); // 1 hour

      await prisma.passwordResetToken.create({
        data: {
          email,
          token,
          expires,
        },
      });

      // Send the actual password reset email
      try {
        await sendPasswordResetEmail(email, token);
      } catch (emailError) {
        console.error("Failed to send password reset email:", emailError);
        // Don't reveal email failure to user for security
      }
    }

    return { success: true, message: "If an account exists with that email, we've sent a reset link." };
  } catch {
    return { success: false, message: "Something went wrong." };
  }
}
