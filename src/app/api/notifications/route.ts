import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createApiResponse, createApiError, withAuth } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  return withAuth(async (session) => {
    try {
      const { searchParams } = new URL(req.url);
      const unreadOnly = searchParams.get("unreadOnly") === "true";

      const where: any = { userId: (session.user.id as string) };
      if (unreadOnly) {
        where.isRead = false;
      }

      const notifications = await prisma.notification.findMany({
        where,
        orderBy: { createdAt: "desc" },
      });

      return createApiResponse(notifications);
    } catch (error) {
      return createApiError(error);
    }
  });
}
