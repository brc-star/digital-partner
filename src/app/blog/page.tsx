import { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { format } from 'date-fns';
import { Clock, User } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog | Insights & Resources | BRC STAR',
  description: 'Read our latest thoughts, insights, and technical resources on digital transformation, app development, and web technologies.',
};

function getReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / 200);
}

const FALLBACK_POSTS = [
  {
    id: "sample-1",
    title: "[Sample] Building Scalable Web Applications with Next.js",
    slug: "sample-building-scalable-web-apps-nextjs",
    excerpt: "Learn architectural strategies for building enterprise-grade, high-performance web applications using the Next.js App Router and React Server Components.",
    content: "Enterprise web platforms require resilient architecture, optimal caching strategies, and streamlined state management. In this guide, we explore best practices for Next.js in production.",
    category: "WEB_DEV",
    tags: ["Next.js", "React", "Web Architecture"],
    publishedAt: new Date("2026-08-01"),
    author: { name: "BRC STAR Technical Team" },
  },
  {
    id: "sample-2",
    title: "[Sample] Mobile App Development: Choosing the Right Platform",
    slug: "sample-mobile-app-development-choosing-platform",
    excerpt: "A comprehensive comparison between React Native, Flutter, and native iOS/Android for enterprise mobility.",
    content: "Selecting the right mobile tech stack is crucial for balancing time-to-market with long-term maintainability.",
    category: "APP_DEV",
    tags: ["Mobile", "React Native", "iOS", "Android"],
    publishedAt: new Date("2026-08-10"),
    author: { name: "BRC STAR Mobile Team" },
  },
  {
    id: "sample-3",
    title: "[Sample] Enterprise Digital Transformation: A Strategic Approach",
    slug: "sample-enterprise-digital-transformation",
    excerpt: "Navigating technology modernization, legacy migration, and cloud adoption for growing businesses.",
    content: "Digital transformation is not merely about adopting new software; it involves rethinking workflows and customer value delivery.",
    category: "ENTERPRISE",
    tags: ["Enterprise", "Digital Transformation", "Strategy"],
    publishedAt: new Date("2026-08-15"),
    author: { name: "BRC STAR Advisory" },
  },
];

export default async function BlogPage() {
  let posts: any[] = [];
  try {
    posts = await prisma.blogPost.findMany({
      where: {
        status: 'PUBLISHED',
      },
      include: {
        author: {
          select: { name: true },
        },
      },
      orderBy: {
        publishedAt: 'desc',
      },
    });
  } catch (error) {
    posts = FALLBACK_POSTS;
  }

  if (posts.length === 0) {
    posts = FALLBACK_POSTS;
  }

  const categories = Array.from(new Set(posts.map(p => p.category)));

  return (
    <main className="py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-brand-900 mb-6">
            Insights &amp; Resources
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover the latest trends, expert insights, and technical guides from our team of digital innovators.
          </p>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <span className="px-4 py-2 bg-brand-900 text-white rounded-full text-sm font-medium">All Posts</span>
            {categories.map((cat) => (
              <span key={cat} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-200 cursor-pointer transition">
                {cat.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => {
            const readingTime = getReadingTime(post.content || '');
            return (
              <article 
                key={post.id} 
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group"
              >
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-semibold px-3 py-1 bg-brand-50 text-brand-700 rounded-full uppercase tracking-wider">
                      {post.category?.replace(/_/g, ' ')}
                    </span>
                    <div className="flex items-center text-slate-400 text-xs gap-1">
                      <Clock size={14} />
                      <span>{readingTime} min read</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-brand-900 mb-3 group-hover:text-accent-600 transition-colors line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 mt-auto">
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-slate-400" />
                      <span>{post.author?.name || 'BRC STAR'}</span>
                    </div>
                    {post.publishedAt && (
                      <time dateTime={new Date(post.publishedAt).toISOString()}>
                        {format(new Date(post.publishedAt), 'MMM dd, yyyy')}
                      </time>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
