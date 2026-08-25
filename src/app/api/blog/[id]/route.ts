import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { blogPostSchema } from "@/lib/validators";
import { createApiResponse, createApiError, withAuth, withRole } from "@/lib/api-helpers";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await auth();
    const isAdmin = (session?.user?.role as string) === "ADMIN";

    const post = await prisma.blogPost.findUnique({
      where: { id },
      include: {
        author: { select: { name: true, image: true } },
      },
    });

    if (!post) return createApiError("Post not found", 404);

    if (!isAdmin && post.status !== "PUBLISHED") {
      return createApiError("Forbidden", 403);
    }

    return createApiResponse(post);
  } catch (error) {
    return createApiError(error);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withRole(["ADMIN"], async (session) => {
    try {
      const body = await req.json();
      const validated = blogPostSchema.partial().parse(body);

      const post = await prisma.blogPost.update({
        where: { id },
        data: validated,
      });

      return createApiResponse(post);
    } catch (error) {
      return createApiError(error);
    }
  });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return withRole(["ADMIN"], async (session) => {
    try {
      await prisma.blogPost.delete({ where: { id } });
      return createApiResponse({ success: true, message: "Deleted" });
    } catch (error) {
      return createApiError(error);
    }
  });
}
