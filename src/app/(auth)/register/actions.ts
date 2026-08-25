"use server";

import { registerSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signIn } from "@/lib/auth";

interface ActionState {
  errors?: Record<string, string[]>;
  message?: string;
}

export async function registerAction(prevState: ActionState | null, formData: FormData): Promise<ActionState> {
  const data = Object.fromEntries(formData.entries());
  
  const validatedFields = registerSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Register.",
    };
  }

  const { name, email, password, company, phone } = validatedFields.data;

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { message: "Email already in use." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        email,
        hashedPassword,
        company,
        phone,
        role: "CLIENT",
      },
    });

    await signIn("credentials", {
      email,
      password,
      redirectTo: "/portal",
    });
    
    return { message: "Success" };
  } catch (error) {
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error;
    }
    return { message: "Failed to create account." };
  }
}
