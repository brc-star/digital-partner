import type { 
  User, Project, Quotation, QuotationItem, Deliverable, 
  BlogPost, ContactEnquiry, Notification, Message, 
  Service, Milestone, ProjectTeam, Role, ProjectStatus, 
  QuotationStatus, BlogCategory, PostStatus, EnquiryType, 
  EnquiryStatus, MilestoneStatus 
} from '@prisma/client'

// Re-export Prisma enums
export type { 
  Role, ProjectStatus, QuotationStatus, BlogCategory, 
  PostStatus, EnquiryType, EnquiryStatus, MilestoneStatus 
}

// Extended types with relations
export type UserWithRelations = User & {
  projects?: ProjectWithRelations[]
  assignedProjects?: (ProjectTeam & { project: Project })[]
  notifications?: Notification[]
}

export type ProjectWithRelations = Project & {
  client: Pick<User, 'id' | 'name' | 'email' | 'company'>
  teamMembers?: (ProjectTeam & { user: Pick<User, 'id' | 'name' | 'email'> })[]
  quotations?: Quotation[]
  deliverables?: Deliverable[]
  messages?: (Message & { sender: Pick<User, 'id' | 'name' | 'image'> })[]
  milestones?: Milestone[]
  _count?: {
    quotations: number
    deliverables: number
    messages: number
    milestones: number
  }
}

export type QuotationWithItems = Quotation & {
  items: QuotationItem[]
  project: Pick<Project, 'id' | 'title' | 'slug'>
}

export type BlogPostWithAuthor = BlogPost & {
  author: Pick<User, 'id' | 'name' | 'image'>
}

export type MessageWithSender = Message & {
  sender: Pick<User, 'id' | 'name' | 'image'>
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

// Navigation types
export interface NavItem {
  label: string
  href: string
  description?: string
  children?: NavItem[]
}

// Form types
export interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  type: EnquiryType
  message: string
  budget?: string
  serviceInterest?: string
}

export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
  company?: string
  phone?: string
}

// Pricing types
export interface PricingTier {
  name: string
  price: string
  description: string
  features: string[]
  notIncluded?: string[]
  popular?: boolean
}

// Industry type
export interface Industry {
  name: string
  slug: string
  icon: string
  description: string
}

// Process step type
export interface ProcessStep {
  step: number
  title: string
  description: string
}

// Auth session extension
export interface SessionUser {
  id: string
  name: string | null
  email: string | null
  image: string | null
  role: Role
}
