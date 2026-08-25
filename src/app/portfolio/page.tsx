import { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ArrowRight, Briefcase, ExternalLink, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Portfolio & Case Studies | BRC STAR',
  description: 'Explore our track record of successful digital transformations and custom enterprise solutions.',
};

const FALLBACK_PORTFOLIO = [
  {
    id: 'proj-1',
    title: '[Illustrative] E-Commerce Platform Modernization',
    slug: 'illustrative-ecommerce-modernization',
    description: 'A comprehensive modernization of a retail commerce ecosystem, migrating from legacy monolith to a high-speed Next.js microservices architecture with automated inventory synchronization.',
    industry: 'Retail & E-Commerce',
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    status: 'DELIVERED',
    portfolioDescription: 'Re-engineered the digital storefront to achieve 99.9% uptime and sub-second page loads, boosting user engagement and checkout conversion rates.',
  },
  {
    id: 'proj-2',
    title: '[Illustrative] Healthcare Management & Telemedicine Portal',
    slug: 'illustrative-healthcare-portal',
    description: 'An enterprise-grade patient portal featuring real-time appointment scheduling, encrypted electronic health records (EHR), and secure video consultation modules.',
    industry: 'Healthcare',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'WebRTC'],
    status: 'IN_PROGRESS',
    portfolioDescription: 'Designed with strict privacy standards, role-based practitioner controls, and cross-platform access for clinicians and patients alike.',
  },
  {
    id: 'proj-3',
    title: '[Illustrative] Smart Mobility & EV Fleet Management',
    slug: 'illustrative-ev-fleet-platform',
    description: 'IoT telemetry and route optimization dashboard for electric vehicle fleet operators, tracking battery health, charging schedules, and driver analytics.',
    industry: 'EV & Mobility',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'IoT MQTT'],
    status: 'DELIVERED',
    portfolioDescription: 'Real-time telemetry streaming and predictive maintenance alerting built to scale across distributed fleet operations.',
  }
];

export default async function PortfolioPage() {
  let projects: any[] = [];
  try {
    projects = await prisma.project.findMany({
      where: {
        isPortfolioVisible: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  } catch {
    projects = FALLBACK_PORTFOLIO;
  }

  if (projects.length === 0) {
    projects = FALLBACK_PORTFOLIO;
  }

  return (
    <main className="py-24 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-brand-900 mb-6">
            Featured Case Studies
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover how we help businesses across industries scale, automate, and innovate with cutting-edge digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
            >
              <div className="h-48 bg-gradient-to-br from-brand-900 to-brand-800 p-6 flex flex-col justify-between text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-500/10 rounded-full blur-2xl -mr-10 -mt-10" />
                <div className="flex items-center justify-between z-10">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-white/10 rounded-full text-brand-100 backdrop-blur-sm">
                    {project.industry || 'Digital Solution'}
                  </span>
                  <Badge variant={project.status === 'DELIVERED' ? 'success' : 'pipeline'}>
                    {project.status?.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="z-10">
                  <h3 className="text-xl font-bold font-playfair line-clamp-2 text-white group-hover:text-accent-400 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">
                  {project.portfolioDescription || project.description}
                </p>

                {project.techStack && project.techStack.length > 0 && (
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech: string) => (
                        <span key={tech} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="text-xs text-slate-400">+{project.techStack.length - 4}</span>
                      )}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <Link 
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-900 hover:text-accent-600 transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
