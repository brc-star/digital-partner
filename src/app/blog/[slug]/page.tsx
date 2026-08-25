import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { format } from 'date-fns';
import { Clock, User, Calendar, ArrowLeft } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

type PageProps = {
  params: Promise<{ slug: string }>;
};

const FALLBACK_POSTS: Record<string, any> = {
  "sample-building-scalable-web-apps-nextjs": {
    id: "sample-1",
    title: "[Sample] Building Scalable Web Applications with Next.js",
    slug: "sample-building-scalable-web-apps-nextjs",
    excerpt: "Learn architectural strategies for building enterprise-grade, high-performance web applications using the Next.js App Router and React Server Components.",
    content: `
      <h2>1. The Evolution of Enterprise Web Applications</h2>
      <p>Modern enterprise platforms require more than just clean UI. They demand sub-second initial page loads, rock-solid security headers, dynamic SEO optimization, and high availability.</p>
      
      <h2>2. Leveraging React Server Components (RSC)</h2>
      <p>By executing data fetching and heavy rendering on the server, React Server Components significantly reduce client-side JavaScript payloads. This translates directly to superior Core Web Vitals (LCP, INP, and CLS) and improved search engine rankings.</p>

      <h2>3. Robust State Management and Security</h2>
      <p>With Server Actions and secure session tokens, sensitive API secrets and database operations never leak to the browser. At BRC STAR, we engineer web solutions built to enterprise specifications.</p>
    `,
    category: "WEB_DEV",
    tags: ["Next.js", "React", "Web Architecture"],
    publishedAt: new Date("2026-08-01"),
    updatedAt: new Date("2026-08-01"),
    author: { name: "BRC STAR Engineering" },
  },
  "sample-mobile-app-development-choosing-platform": {
    id: "sample-2",
    title: "[Sample] Mobile App Development: Choosing the Right Platform",
    slug: "sample-mobile-app-development-choosing-platform",
    excerpt: "A comprehensive comparison between React Native, Flutter, and native iOS/Android for enterprise mobility.",
    content: `
      <h2>1. Balancing Time-to-Market with Native Feel</h2>
      <p>Choosing the right mobile strategy is one of the most critical decisions for a growing business. Cross-platform frameworks like React Native provide near-native performance while sharing up to 90% of business logic across platforms.</p>
      
      <h2>2. When to Go Native</h2>
      <p>Applications requiring complex low-level Bluetooth LE communication, real-time audio/video processing, or proprietary hardware integrations may benefit from native Swift / Kotlin modules.</p>
    `,
    category: "APP_DEV",
    tags: ["Mobile", "React Native", "iOS", "Android"],
    publishedAt: new Date("2026-08-10"),
    updatedAt: new Date("2026-08-10"),
    author: { name: "BRC STAR Mobile Team" },
  },
  "sample-enterprise-digital-transformation": {
    id: "sample-3",
    title: "[Sample] Enterprise Digital Transformation: A Strategic Approach",
    slug: "sample-enterprise-digital-transformation",
    excerpt: "Navigating technology modernization, legacy migration, and cloud adoption for growing businesses.",
    content: `
      <h2>1. Legacy System Modernization</h2>
      <p>Transforming monolithic ERPs into modular API ecosystems allows businesses to innovate faster without disrupting ongoing operations.</p>
      
      <h2>2. The BRC STAR Methodology</h2>
      <p>We work closely with leadership to audit existing software, identify bottlenecks, and build tailored digital roadmaps.</p>
    `,
    category: "ENTERPRISE",
    tags: ["Enterprise", "Digital Transformation", "Strategy"],
    publishedAt: new Date("2026-08-15"),
    updatedAt: new Date("2026-08-15"),
    author: { name: "BRC STAR Advisory" },
  },
};

function getReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  
  let post: any = null;
  try {
    post = await prisma.blogPost.findUnique({
      where: { slug },
    });
  } catch {
    post = FALLBACK_POSTS[slug];
  }

  if (!post) {
    post = FALLBACK_POSTS[slug];
  }

  if (!post) {
    return { title: 'Post Not Found | BRC STAR' };
  }

  return {
    title: post.metaTitle || `${post.title} | Blog | BRC STAR`,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  
  let post: any = null;
  let relatedPosts: any[] = [];

  try {
    post = await prisma.blogPost.findUnique({
      where: { slug },
      include: {
        author: {
          select: { name: true, image: true },
        },
      },
    });

    if (post) {
      relatedPosts = await prisma.blogPost.findMany({
        where: {
          category: post.category,
          status: 'PUBLISHED',
          id: { not: post.id },
        },
        take: 3,
        orderBy: { publishedAt: 'desc' },
      });
    }
  } catch (error) {
    post = FALLBACK_POSTS[slug];
  }

  if (!post) {
    post = FALLBACK_POSTS[slug];
  }

  if (!post) {
    notFound();
  }

  const readingTime = getReadingTime(post.content || '');
  
  return (
    <main className="py-24 bg-white">
      <article className="container mx-auto px-4 max-w-4xl">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-900 transition-colors mb-8 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to all insights</span>
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-semibold px-3 py-1 bg-brand-50 text-brand-700 rounded-full uppercase tracking-wider">
              {post.category?.replace(/_/g, ' ')}
            </span>
            <div className="flex items-center text-slate-400 text-xs gap-1">
              <Clock size={14} />
              <span>{readingTime} min read</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-playfair font-bold text-brand-900 leading-tight mb-8">
            {post.title}
          </h1>

          <div className="flex items-center justify-between py-6 border-y border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-800 flex items-center justify-center font-bold">
                {post.author?.name ? post.author.name[0] : 'B'}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">{post.author?.name || 'BRC STAR Engineering'}</p>
                <p className="text-xs text-slate-500">Author</p>
              </div>
            </div>
            {post.publishedAt && (
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Calendar size={16} />
                <span>{format(new Date(post.publishedAt), 'MMMM dd, yyyy')}</span>
              </div>
            )}
          </div>
        </header>

        <div 
          className="prose prose-lg max-w-none text-slate-700 leading-relaxed mb-16"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.tags && post.tags.length > 0 && (
          <div className="pt-8 border-t border-slate-100 mb-16">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Related Topics</h4>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: string) => (
                <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-brand-900 text-white rounded-3xl p-8 md:p-12 text-center my-16">
          <h3 className="text-2xl md:text-3xl font-playfair font-bold mb-4">
            Looking to build a digital solution?
          </h3>
          <p className="text-brand-100 max-w-xl mx-auto mb-8">
            Partner with BRC STAR to design, engineer, and scale modern web and mobile applications tailored to your business.
          </p>
          <Link 
            href="/contact"
            className="inline-flex px-8 py-3.5 bg-accent-500 text-brand-900 font-semibold rounded-lg hover:bg-accent-400 transition"
          >
            Start a Conversation
          </Link>
        </div>
      </article>
    </main>
  );
}
