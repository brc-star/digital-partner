import { requireRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { updateBlogPost } from './actions'
import { notFound } from 'next/navigation'

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole('ADMIN')
  const { id } = await params
  
  const post = await prisma.blogPost.findUnique({ where: { id } })
  if (!post) notFound()

  return (
    <Container className="py-8 max-w-3xl">
      <h1 className="text-3xl font-playfair font-semibold text-brand-900 mb-6">Edit Blog Post</h1>
      <Card className="p-6">
        <form action={updateBlogPost.bind(null, id)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <Input name="title" defaultValue={post.title} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Slug</label>
              <Input name="slug" defaultValue={post.slug} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Excerpt</label>
            <textarea name="excerpt" defaultValue={post.excerpt} className="flex min-h-[80px] w-full rounded-md border border-brand-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Content (Markdown)</label>
            <textarea name="content" defaultValue={post.content} className="flex min-h-[200px] w-full rounded-md border border-brand-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 font-mono" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <Input name="category" defaultValue={post.category} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
              <Input name="tags" defaultValue={(post.tags || []).join(', ')} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Featured Image URL</label>
              <Input name="featuredImage" defaultValue={post.featuredImage || ''} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select name="status" defaultValue={post.status} className="flex h-10 w-full rounded-md border border-brand-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Meta Title</label>
              <Input name="metaTitle" defaultValue={post.metaTitle || ''} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Meta Description</label>
              <Input name="metaDescription" defaultValue={post.metaDescription || ''} />
            </div>
          </div>
          <div className="pt-4">
            <Button type="submit" className="w-full">Save Changes</Button>
          </div>
        </form>
      </Card>
    </Container>
  )
}
