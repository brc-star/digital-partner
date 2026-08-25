import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { INDUSTRIES } from '@/lib/constants';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((ind) => ind.slug === slug);

  if (!industry) {
    return {
      title: 'Industry Not Found | BRC STAR',
    };
  }

  return {
    title: `${industry.name} Solutions | BRC STAR`,
    description: industry.description,
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = INDUSTRIES.find((ind) => ind.slug === slug);

  if (!industry) {
    notFound();
  }

  const IconComponent = (LucideIcons as any)[industry.icon] || LucideIcons.Briefcase;

  return (
    <main className="py-24">
      {/* Hero Section */}
      <section className="container mx-auto px-4 max-w-7xl mb-24">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="h-20 w-20 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-900 mb-8">
            <IconComponent size={40} />
          </div>
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-brand-900 mb-6">
            {industry.name} Solutions
          </h1>
          <p className="text-xl text-slate-600">
            {industry.description}
          </p>
        </div>
      </section>

      {/* Problem -> Approach -> Solution */}
      <section className="bg-slate-50 py-24 mb-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-semibold text-brand-900 mb-4 flex items-center">
                <LucideIcons.AlertCircle className="mr-3 text-accent-500" />
                The Challenge
              </h3>
              <p className="text-slate-600 leading-relaxed">
                The {industry.name.toLowerCase()} industry is rapidly evolving. Traditional systems often struggle to keep pace with changing customer expectations, regulatory requirements, and the need for operational efficiency.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-semibold text-brand-900 mb-4 flex items-center">
                <LucideIcons.Lightbulb className="mr-3 text-accent-500" />
                Our Approach
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We take a holistic view of your operations, focusing on user-centric design, robust architecture, and scalable technology to build platforms that address core business bottlenecks.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-semibold text-brand-900 mb-4 flex items-center">
                <LucideIcons.CheckCircle className="mr-3 text-accent-500" />
                The Solution
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Custom-built enterprise software, intuitive applications, and seamless integrations that transform raw data into actionable insights and streamline day-to-day operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Services & CTA */}
      <section className="container mx-auto px-4 max-w-7xl">
        <div className="bg-brand-900 text-white rounded-3xl p-12 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
            Ready to transform your {industry.name} business?
          </h2>
          <p className="text-brand-50/80 max-w-2xl mx-auto mb-10 text-lg">
            Let's discuss how our tailored digital solutions can help you achieve your business objectives and stay ahead of the competition.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white font-semibold rounded-lg transition-colors inline-flex items-center"
            >
              Discuss Your Project
              <LucideIcons.ArrowRight size={20} className="ml-2" />
            </Link>
            <Link 
              href="/services" 
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
