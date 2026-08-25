import type { NextAuthConfig } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

// Demo admin account for development (works without database)
const DEMO_ADMIN = {
  id: 'admin-demo-001',
  name: 'Admin',
  email: 'admin@brcstar.in',
  role: 'ADMIN',
  // Password: Admin@123
  hashedPassword: '$2a$10$gwE7ucsTrNFA5yNWjHgNAOkyGOU84KS0TApfQl9a142ogJEcd8ygG',
}

export default {
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const validated = loginSchema.safeParse(credentials)
        if (!validated.success) return null

        const { email, password } = validated.data

        // 1. Try demo admin first (always available, no DB needed)
        if (email === DEMO_ADMIN.email) {
          const passwordMatch = await bcrypt.compare(password, DEMO_ADMIN.hashedPassword)
          if (!passwordMatch) return null
          return {
            id: DEMO_ADMIN.id,
            name: DEMO_ADMIN.name,
            email: DEMO_ADMIN.email,
            role: DEMO_ADMIN.role,
          }
        }

        // 2. Try database lookup
        try {
          const { prisma } = await import('@/lib/prisma')

          const user = await prisma.user.findUnique({
            where: { email },
          })

          if (!user || !user.hashedPassword) return null

          const passwordMatch = await bcrypt.compare(password, user.hashedPassword)
          if (!passwordMatch) return null

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image,
            role: user.role,
          }
        } catch {
          // Database unavailable — only demo admin can log in
          return null
        }
      },
    }),
  ],
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isPortal = nextUrl.pathname.startsWith('/portal')

      if (isPortal && !isLoggedIn) {
        return Response.redirect(new URL('/login', nextUrl))
      }

      return true
    },
  },
  session: {
    strategy: 'jwt',
  },
} satisfies NextAuthConfig
