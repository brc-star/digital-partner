import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createApiResponse, createApiError, withAuth, withRole } from "@/lib/api-helpers";
export async function GET(req: NextRequest) {
  return withRole(["ADMIN"], async (session) => {
    try {
      const clients = await prisma.user.findMany({
        where: { role: "CLIENT" },
        include: {
          _count: {
            select: { projects: true },
          },
        },
      });

      return createApiResponse(clients);
    } catch (error) {
      return createApiError(error);
    }
  });
}
