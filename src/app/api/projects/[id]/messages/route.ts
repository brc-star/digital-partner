import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createApiResponse, createApiError, withAuth } from "@/lib/api-helpers";
import { z } from "zod";

const messageSchema = z.object({
  content: z.string().min(1),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: projectId } = await params;
  return withAuth(async (session) => {
    try {
      const project = await prisma.project.findUnique({ where: { id: projectId } });
      if (!project) return createApiError("Project not found", 404);

      if ((session.user.role as string) === "CLIENT" && project.clientId !== (session.user.id as string)) {
        return createApiError("Forbidden", 403);
      }

      const messages = await prisma.message.findMany({
        where: { projectId },
        include: {
          sender: {
            select: { id: true, name: true, image: true, role: true },
          },
        },
        orderBy: { createdAt: "asc" },
      });

      return createApiResponse(messages);
    } catch (error) {
      return createApiError(error);
    }
  });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: projectId } = await params;
  return withAuth(async (session) => {
    try {
      const body = await req.json();
      const validated = messageSchema.parse(body);

      const project = await prisma.project.findUnique({ where: { id: projectId } });
      if (!project) return createApiError("Project not found", 404);

      if ((session.user.role as string) === "CLIENT" && project.clientId !== (session.user.id as string)) {
        return createApiError("Forbidden", 403);
      }

      const message = await prisma.message.create({
        data: {
          content: validated.content,
          projectId,
          senderId: (session.user.id as string),
        },
      });

      const recipientId = (session.user.role as string) === "CLIENT" ? null : project.clientId; 
      if (recipientId) {
        await prisma.notification.create({
          data: {
            type: "PROJECT_UPDATE",
            userId: recipientId,
            title: "New Message",
            message: `You have a new message on project ${project.title}.`,
            link: `/dashboard/projects/${project.id}/messages`,
          },
        });
      }

      return createApiResponse(message, 201);
    } catch (error) {
      return createApiError(error);
    }
  });
}
