import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/lib/validators";
import { createApiResponse, createApiError, withAuth, withRole } from "@/lib/api-helpers";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withAuth(async (session) => {
    try {
      const role = (session.user.role as string);
      const userId = (session.user.id as string);

      const project = await prisma.project.findUnique({
        where: { id },
        include: {
          milestones: true,
          quotations: true,
          deliverables: true,
          messages: {
            include: {
              sender: {
                select: { name: true, image: true, role: true },
              },
            },
          },
        },
      });

      if (!project) {
        return createApiError("Project not found", 404);
      }

      if (role === "CLIENT" && project.clientId !== userId) {
        return createApiError("Unauthorized access", 403);
      }

      return createApiResponse(project);
    } catch (error) {
      return createApiError(error);
    }
  });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withRole(["ADMIN", "TEAM_MEMBER"], async (session) => {
    try {
      const body = await req.json();
      const validatedData = projectSchema.partial().parse(body);
      
      const existingProject = await prisma.project.findUnique({ where: { id } });
      if (!existingProject) {
        return createApiError("Project not found", 404);
      }

      const updatedProject = await prisma.project.update({
        where: { id },
        data: validatedData,
      });

      if (validatedData.status && validatedData.status !== existingProject.status) {
        await prisma.notification.create({
          data: {
            type: "PROJECT_UPDATE",
            userId: existingProject.clientId,
            title: "Project Status Updated",
            message: `Your project ${existingProject.title} status has been updated to ${validatedData.status}.`,
            link: `/dashboard/projects/${existingProject.id}`,
          },
        });
      }

      return createApiResponse(updatedProject);
    } catch (error) {
      return createApiError(error);
    }
  });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withRole(["ADMIN"], async (session) => {
    try {
      await prisma.project.delete({ where: { id } });
      return createApiResponse({ success: true, message: "Project deleted successfully" });
    } catch (error) {
      return createApiError(error);
    }
  });
}
