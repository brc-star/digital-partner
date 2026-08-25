import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { quotationSchema } from "@/lib/validators";
import { createApiResponse, createApiError, withAuth, withRole } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  return withAuth(async (session) => {
    try {
      const role = (session.user.role as string);
      
      let whereClause: any = {};
      if (role === "CLIENT") {
        whereClause = { project: { clientId: (session.user.id as string) } };
      }

      const quotations = await prisma.quotation.findMany({
        where: whereClause,
        include: {
          project: {
            select: { title: true },
          },
        },
      });

      return createApiResponse(quotations);
    } catch (error) {
      return createApiError(error);
    }
  });
}

export async function POST(req: NextRequest) {
  return withRole(["ADMIN"], async (session) => {
    try {
      const body = await req.json();
      const validated = quotationSchema.parse(body);

      const subtotal = validated.items.reduce((acc: number, item: any) => acc + item.price * item.quantity, 0);
      const taxRate = validated.taxRate || 0;
      const taxAmount = subtotal * (taxRate / 100);
      const total = subtotal + taxAmount;

      const quotation = await prisma.quotation.create({
        data: {
          projectId: validated.projectId,
          subtotal,
          taxRate,
          taxAmount,
          total,
          currency: validated.currency || "USD",
          notes: validated.notes || "",
          status: "DRAFT",
          validUntil: validated.validUntil ? new Date(validated.validUntil) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          items: {
            create: validated.items.map((item: any, index: number) => ({
              description: item.description,
              amount: item.price * item.quantity,
              sortOrder: index,
            })),
          },
        },
        include: {
          items: true,
        },
      });

      return createApiResponse(quotation, 201);
    } catch (error) {
      return createApiError(error);
    }
  });
}
