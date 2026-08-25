import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createApiResponse, createApiError, withAuth } from "@/lib/api-helpers";
import { z } from "zod";

const updateStatusSchema = z.object({
  status: z.enum(["DRAFT", "SENT", "ACCEPTED", "REJECTED"]),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withAuth(async (session) => {
    try {
      const quotation = await prisma.quotation.findUnique({
        where: { id },
        include: {
          items: true,
          project: { select: { clientId: true, title: true } },
        },
      });

      if (!quotation) return createApiError("Quotation not found", 404);

      if ((session.user.role as string) === "CLIENT" && quotation.project.clientId !== (session.user.id as string)) {
        return createApiError("Forbidden", 403);
      }

      return createApiResponse(quotation);
    } catch (error) {
      return createApiError(error);
    }
  });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withAuth(async (session) => {
    try {
      const body = await req.json();
      const { status } = updateStatusSchema.parse(body);

      const quotation = await prisma.quotation.findUnique({
        where: { id },
        include: { project: true },
      });

      if (!quotation) return createApiError("Quotation not found", 404);

      if ((session.user.role as string) === "CLIENT") {
        if (quotation.project.clientId !== (session.user.id as string)) return createApiError("Forbidden", 403);
        if (status !== "ACCEPTED" && status !== "REJECTED") {
          return createApiError("Clients can only accept or reject quotations", 400);
        }
      } else if ((session.user.role as string) !== "ADMIN") {
        return createApiError("Forbidden", 403);
      }

      const updated = await prisma.quotation.update({
        where: { id },
        data: { status },
      });

      return createApiResponse(updated);
    } catch (error) {
      return createApiError(error);
    }
  });
}
