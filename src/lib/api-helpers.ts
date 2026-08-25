import { NextResponse } from 'next/server'
import type { ZodSchema } from 'zod'
import { auth } from '@/lib/auth'
import type { Role } from '@prisma/client'
import type { Session } from 'next-auth'

/** Session type with guaranteed non-null user */
type AuthenticatedSession = Session & {
  user: NonNullable<Session["user"]> & { id: string; role: string };
};

export function createApiResponse<T>(data: T, status = 200) {
  return NextResponse.json(
    { success: true, data },
    { status }
  )
}

export function createApiError(error: unknown, status = 400) {
  const message = typeof error === 'string' ? error : error instanceof Error ? error.message : 'An error occurred'
  return NextResponse.json(
    { success: false, error: message },
    { status }
  )
}

export async function withAuth(handler: (session: AuthenticatedSession) => Promise<NextResponse>) {
  const session = await auth()
  if (!session?.user?.id) {
    return createApiError('Unauthorized', 401)
  }
  return handler(session as AuthenticatedSession)
}

export async function withRole(
  roles: Role[],
  handler: (session: AuthenticatedSession) => Promise<NextResponse>
) {
  const session = await auth()
  if (!session?.user?.id) {
    return createApiError('Unauthorized', 401)
  }
  const userRole = session.user.role as Role | undefined;
  if (!userRole || !roles.includes(userRole)) {
    return createApiError('Forbidden', 403)
  }
  return handler(session as AuthenticatedSession)
}

export async function validateBody<T>(request: Request, schema: ZodSchema<T>): Promise<{ data: T | null; error: NextResponse | null }> {
  try {
    const body = await request.json()
    const result = schema.safeParse(body)
    if (!result.success) {
      return {
        data: null,
        error: NextResponse.json(
          { 
            success: false, 
            error: 'Validation failed', 
            details: result.error.flatten().fieldErrors 
          },
          { status: 422 }
        ),
      }
    }
    return { data: result.data, error: null }
  } catch {
    return {
      data: null,
      error: createApiError('Invalid request body', 400),
    }
  }
}
