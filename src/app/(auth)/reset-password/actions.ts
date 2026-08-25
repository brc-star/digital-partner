"use server";

import { resetPasswordSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

interface ActionState {
  errors?: Record<string, string[]>;
  message?: string;
  success?: boolean;
}

export async function resetPasswordAction(prevState: ActionState | null, formData: FormData): Promise<ActionState> {
  const data = Object.fromEntries(formData.entries());
  
  const validatedFields = resetPasswordSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Invalid fields.",
    };
  }

  const { token, password } = validatedFields.data;

  try {
    const existingToken = await prisma.passwordResetToken.findUnique({
      where: { token },
    });

    if (!existingToken || existingToken.expires < new Date()) {
      return { success: false, message: "Invalid or expired token." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { email: existingToken.email },
      data: { hashedPassword },
    });

    await prisma.passwordResetToken.delete({
      where: { id: existingToken.id },
    });

    return { success: true, message: "Password updated successfully." };
  } catch {
    return { success: false, message: "Something went wrong." };
  }
}
