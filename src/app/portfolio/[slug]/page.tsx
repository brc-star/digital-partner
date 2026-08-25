import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ArrowLeft, LayoutTemplate, Settings, Target, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type PageProps = {
  params: Promise<{ slug: string }>;
};

const FALLBACK_PROJECTS: Record<string, any> = {
  'illustrative-ecommerce-modernization': {
    id: 'proj-1',
    title: '[Illustrative] E-Commerce Platform Modernization',
    slug: 'illustrative-ecommerce-modernization',
    description: 'A comprehensive modernization of a retail commerce ecosystem, migrating from legacy monolith to a high-speed Next.js microservices architecture with automated inventory synchronization.',
    industry: 'Retail & E-Commerce',
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    status: 'DELIVERED',
    scopeDescription: 'Complete architectural redesign, headless commerce APIs, real-time inventory tracking, and payment gateway integration.',
    portfolioDescription: 'Re-engineered the digital storefront to achieve 99.9% uptime and sub-second page loads, boosting user engagement and checkout conversion rates.',
  },
  'illustrative-healthcare-portal': {
    id: 'proj-2',
    title: '[Illustrative] Healthcare Management & Telemedicine Portal',
    slug: 'illustrative-healthcare-portal',
    description: 'An enterprise-grade patient portal featuring real-time appointment scheduling, encrypted electronic health records (EHR), and secure video consultation modules.',
    industry: 'Healthcare',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'WebRTC'],
    status: 'IN_PROGRESS',
    scopeDescription: 'HIPAA-compliant EHR database design, doctor schedule calendar sync, and real-time messaging.',
    portfolioDescription: 'Designed with strict privacy standards, role-based practitioner controls, and cross-platform access for clinicians and patients alike.',
  },
  'illustrative-ev-fleet-platform': {
    id: 'proj-3',
    title: '[Illustrative] Smart Mobility & EV Fleet Management',
    slug: 'illustrative-ev-fleet-platform',
    description: 'IoT telemetry and route optimization dashboard for electric vehicle fleet operators, tracking battery health, charging schedules, and driver analytics.',
    industry: 'EV & Mobility',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'IoT MQTT'],
    status: 'DELIVERED',
    scopeDescription: 'High-throughput telemetry ingestion, interactive map visualizations, and charge-cycle reporting.',
    portfolioDescription: 'Real-time telemetry streaming and predictive maintenance alerting built to scale across distributed fleet operations.',
  }
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  
  let project: any = null;
  try {
    project = await prisma.project.findUnique({
      where: { slug },
    });
  } catch {
    project = FALLBACK_PROJECTS[slug];
  }

  if (!project) {
    project = FALLBACK_PROJECTS[slug];
  }

  if (!project) {
    return { title: 'Project Not Found | BRC STAR' };
  }

  return {
    title: `${project.title} | Case Study | BRC STAR`,
    description: project.portfolioDescription || project.description,
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  
  let project: any = null;
  try {
    project = await prisma.project.findUnique({
      where: { slug },
    });
  } catch {
    project = FALLBACK_PROJECTS[slug];
  }

  if (!project) {
    project = FALLBACK_PROJECTS[slug];
  }

  if (!project) {
    notFound();
  }

  return (
    <main className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <Link href="/portfolio" className="inline-flex items-center text-slate-500 hover:text-brand-600 mb-12 transition-colors font-medium">
          <ArrowLeft size={16} className="mr-2" />
          Back to Portfolio
        </Link>
        
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-12 rounded-r-lg">
          <p className="text-amber-800 text-sm font-medium">
            This is an illustrative case study demonstrating the platform layout and technical solution format.
          </p>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold px-3 py-1 bg-brand-50 text-brand-700 rounded-full">
              {project.industry || 'Enterprise'}
            </span>
            <Badge variant={project.status === 'DELIVERED' ? 'success' : 'pipeline'}>
              {project.status?.replace('_', ' ')}
            </Badge>
          </div>

          <h1 className="text-3xl md:text-5xl font-playfair font-bold text-brand-900 mb-6 leading-tight">
            {project.title}
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">
            {project.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-3 text-brand-900 font-semibold">
              <Target size={20} className="text-accent-500" />
              <span>Project Scope</span>
            </div>
            <p className="text-slate-600 text-sm">
              {project.scopeDescription || 'Full-cycle enterprise software development, testing, and cloud deployment.'}
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-3 text-brand-900 font-semibold">
              <Settings size={20} className="text-accent-500" />
              <span>Outcome &amp; Value</span>
            </div>
            <p className="text-slate-600 text-sm">
              {project.portfolioDescription || 'Delivered on schedule with measurable improvements in speed and operational efficiency.'}
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-3 text-brand-900 font-semibold">
              <Layers size={20} className="text-accent-500" />
              <span>Technologies</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {project.techStack?.map((tech: string) => (
                <span key={tech} className="text-xs px-2.5 py-1 bg-white border border-slate-200 text-slate-700 rounded-md">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-brand-900 text-white rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-playfair font-bold mb-4">
            Need a similar solution for your business?
          </h3>
          <p className="text-brand-100 max-w-xl mx-auto mb-8">
            Let&apos;s discuss your requirements and how BRC STAR can build a dedicated digital solution for your growth.
          </p>
          <Link 
            href="/contact"
            className="inline-flex px-8 py-3.5 bg-accent-500 text-brand-900 font-semibold rounded-lg hover:bg-accent-400 transition"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </main>
  );
}
