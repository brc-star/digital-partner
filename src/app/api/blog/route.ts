import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { blogPostSchema } from "@/lib/validators";
import { createApiResponse, createApiError, withAuth, withRole } from "@/lib/api-helpers";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = 10;
    const skip = (page - 1) * limit;

    const session = await auth();
    const isAdmin = (session?.user?.role as string) === "ADMIN";

    const where: any = {};
    if (!isAdmin) {
      where.status = "PUBLISHED";
    }
    if (category) {
      where.categoryId = category;
    }

    const posts = await prisma.blogPost.findMany({
      where,
      include: {
        author: { select: { name: true, image: true } },
      },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    });

    return createApiResponse({ posts, page, limit });
  } catch (error) {
    return createApiError(error);
  }
}

export async function POST(req: NextRequest) {
  return withRole(["ADMIN"], async (session) => {
    try {
      const body = await req.json();
      const validated = blogPostSchema.parse(body);

      const post = await prisma.blogPost.create({
        data: {
          ...validated,
          authorId: (session.user.id as string),
        },
      });

      return createApiResponse(post, 201);
    } catch (error) {
      return createApiError(error);
    }
  });
}
