import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createApiResponse, createApiError, withAuth, withRole } from "@/lib/api-helpers";import { z } from "zod";

const deliverableSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  fileUrl: z.string().url(),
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

      const deliverables = await prisma.deliverable.findMany({
        where: { projectId },
        orderBy: { createdAt: "desc" },
      });

      return createApiResponse(deliverables);
    } catch (error) {
      return createApiError(error);
    }
  });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: projectId } = await params;
  return withRole(["ADMIN", "TEAM_MEMBER"], async (session) => {
    try {
      const body = await req.json();
      const validated = deliverableSchema.parse(body);

      const project = await prisma.project.findUnique({ where: { id: projectId } });
      if (!project) return createApiError("Project not found", 404);

      const deliverable = await prisma.deliverable.create({
        data: {
          ...validated,
          projectId,
          uploadedById: (session.user.id as string),
        },
      });

      return createApiResponse(deliverable, 201);
    } catch (error) {
      return createApiError(error);
    }
  });
}
