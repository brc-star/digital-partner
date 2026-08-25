import { Metadata } from 'next';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { INDUSTRIES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Industries | BRC STAR',
  description: 'Industries we serve with enterprise digital solutions.',
};

export default function IndustriesPage() {
  return (
    <main className="py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-brand-900 mb-6">
            Industries We Serve
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Delivering tailored digital solutions across specialized sectors to drive growth, efficiency, and transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((industry) => {
            const IconComponent = (LucideIcons as any)[industry.icon] || LucideIcons.Briefcase;
            
            return (
              <Link 
                key={industry.slug} 
                href={`/industries/${industry.slug}`}
                className="group flex flex-col p-8 bg-white border border-slate-200 rounded-2xl hover:border-brand-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="h-14 w-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-900 mb-6 group-hover:bg-brand-900 group-hover:text-white transition-colors">
                  <IconComponent size={28} />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">{industry.name}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{industry.description}</p>
                <div className="text-accent-500 font-medium flex items-center group-hover:text-accent-600 transition-colors">
                  Explore Solutions <LucideIcons.ArrowRight size={16} className="ml-2" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
