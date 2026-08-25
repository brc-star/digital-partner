import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/lib/validators";
import { createApiResponse, createApiError, withAuth, withRole } from "@/lib/api-helpers";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  return withAuth(async (session) => {
    try {
      const { searchParams } = new URL(req.url);
      const status = searchParams.get("status") || undefined;
      const role = (session.user.role as string);
      const userId = (session.user.id as string);

      const whereClause: any = {};
      if (status) {
        whereClause.status = status;
      }

      if (role === "CLIENT") {
        whereClause.clientId = userId;
      }

      const projects = await prisma.project.findMany({
        where: whereClause,
        include: {
          client: {
            select: {
              name: true,
              email: true,
            },
          },
          _count: {
            select: {
              quotations: true,
              deliverables: true,
              messages: true,
            },
          },
        },
      });

      return createApiResponse(projects);
    } catch (error) {
      return createApiError(error instanceof Error ? error.message : "Failed to fetch projects");
    }
  });
}

export async function POST(req: NextRequest) {
  return withRole(["ADMIN"], async (session) => {
    try {
      const body = await req.json();
      const validatedData = projectSchema.parse(body);
      const slug = slugify(validatedData.title);

      const project = await prisma.project.create({
        data: {
          ...validatedData,
          slug,
        },
      });

      return createApiResponse(project, 201);
    } catch (error) {
      return createApiError(error instanceof Error ? error.message : "Failed to create project");
    }
  });
}
