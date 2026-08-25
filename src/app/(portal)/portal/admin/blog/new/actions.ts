'use server'
import { requireRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { BlogCategory, PostStatus } from '@prisma/client'

export async function createBlogPost(formData: FormData) {
  const session = await requireRole('ADMIN')
  
  const title = formData.get('title') as string
  const slug = formData.get('slug') as string
  const excerpt = formData.get('excerpt') as string
  const content = formData.get('content') as string
  const category = formData.get('category') as string
  const tagsStr = formData.get('tags') as string
  const featuredImage = formData.get('featuredImage') as string
  const status = formData.get('status') as PostStatus
  const metaTitle = formData.get('metaTitle') as string
  const metaDescription = formData.get('metaDescription') as string

  await prisma.blogPost.create({
    data: {
      title,
      slug,
      excerpt,
      content,
      category: category as BlogCategory,
      tags: tagsStr ? tagsStr.split(',').map(s => s.trim()) : [],
      featuredImage: featuredImage || null,
      status,
      metaTitle: metaTitle || null,
      metaDescription: metaDescription || null,
      authorId: session.user.id,
      publishedAt: status === 'PUBLISHED' ? new Date() : null
    }
  })

  redirect('/portal/admin/blog')
}
