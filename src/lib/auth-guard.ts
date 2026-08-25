import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import type { Session } from "next-auth";

/** Session type with guaranteed non-null user including role */
type AuthenticatedSession = Session & {
  user: NonNullable<Session["user"]> & { id: string; role: string };
};

export async function requireAuth(): Promise<AuthenticatedSession> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session as AuthenticatedSession;
}

export async function requireRole(role: Role): Promise<AuthenticatedSession> {
  const session = await requireAuth();
  if (session.user.role !== role) {
    redirect("/portal");
  }
  return session;
}

export async function requireAnyRole(...roles: Role[]): Promise<AuthenticatedSession> {
  const session = await requireAuth();
  if (!roles.includes(session.user.role as Role)) {
    redirect("/portal");
  }
  return session;
}

export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}
