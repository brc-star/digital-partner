import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
  company: z.string().optional(),
  phone: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  company: z.string().optional(),
  type: z.enum(['NEW_PROJECT', 'PARTNERSHIP', 'CAREER', 'GENERAL']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  budget: z.string().optional(),
  serviceInterest: z.string().optional(),
})

export const projectSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  industry: z.string().optional(),
  techStack: z.array(z.string()).optional().default([]),
  status: z.enum(['ENQUIRY', 'SCOPING', 'QUOTED', 'IN_PROGRESS', 'QA', 'DELIVERED', 'SUPPORT']).optional(),
  clientId: z.string().cuid('Invalid client ID'),
  startDate: z.string().optional(),
  estimatedEndDate: z.string().optional(),
})

export const quotationSchema = z.object({
  projectId: z.string().cuid(),
  items: z.array(z.object({
    description: z.string().min(1),
    hours: z.number().optional(),
    rate: z.number().optional(),
    amount: z.number().min(0),
  })).min(1, 'At least one item is required'),
  taxRate: z.number().default(18),
  validUntil: z.string(),
  notes: z.string().optional(),
  currency: z.string().default('INR'),
})

export const blogPostSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens'),
  excerpt: z.string().min(10),
  content: z.string().min(50),
  featuredImage: z.string().url().optional().or(z.literal('')),
  category: z.enum(['WEB_DEV', 'APP_DEV', 'ENTERPRISE', 'CASE_STUDY', 'INDUSTRY']),
  tags: z.array(z.string()).optional().default([]),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
})

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export const resetPasswordSchema = z.object({
  token: z.string(),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain uppercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

// Inferred types
export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type ContactInput = z.infer<typeof contactSchema>
export type ProjectInput = z.infer<typeof projectSchema>
export type QuotationInput = z.infer<typeof quotationSchema>
export type BlogPostInput = z.infer<typeof blogPostSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
