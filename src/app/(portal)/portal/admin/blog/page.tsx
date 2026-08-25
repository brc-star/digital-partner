import { requireRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export default async function AdminBlogPage() {
  await requireRole('ADMIN')
  
  const posts = await prisma.blogPost.findMany({
    include: { author: true },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <Container className="py-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-playfair font-semibold text-brand-900">Blog Posts</h1>
        <Link href="/portal/admin/blog/new">
          <Button>New Post</Button>
        </Link>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-brand-500 uppercase bg-brand-50 border-b">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Author</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map(p => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-brand-50/50">
                  <td className="px-6 py-4 font-medium text-brand-900">{p.title}</td>
                  <td className="px-6 py-4"><Badge variant="secondary">{p.category}</Badge></td>
                  <td className="px-6 py-4">
                    <Badge variant={p.status === 'PUBLISHED' ? 'success' : 'default'}>{p.status}</Badge>
                  </td>
                  <td className="px-6 py-4">{p.author?.name || 'Unknown'}</td>
                  <td className="px-6 py-4">{formatDate(p.publishedAt || p.createdAt)}</td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/portal/admin/blog/${p.id}/edit`}>
                      <Button variant="outline" size="sm">Edit</Button>
                    </Link>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-brand-500">No blog posts found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </Container>
  )
}
