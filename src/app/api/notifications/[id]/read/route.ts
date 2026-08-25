import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createApiResponse, createApiError, withAuth } from "@/lib/api-helpers";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withAuth(async (session) => {
    try {
      const notification = await prisma.notification.findUnique({
        where: { id },
      });

      if (!notification) return createApiError("Not found", 404);
      if (notification.userId !== (session.user.id as string)) return createApiError("Forbidden", 403);

      const updated = await prisma.notification.update({
        where: { id },
        data: { isRead: true },
      });

      return createApiResponse(updated);
    } catch (error) {
      return createApiError(error);
    }
  });
}
