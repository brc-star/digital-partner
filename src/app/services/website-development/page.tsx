import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Card, CardContent } from '@/components/ui/card';
import { COMPANY } from '@/lib/constants';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: `Website Development | ${COMPANY.name}`,
  description: 'Custom, high-performance website development services using Next.js, React, and modern web technologies.',
};

export default function WebsiteDevelopmentPage() {
  return (
    <main>
      <Section className="bg-brand-50 pt-20 pb-16">
        <Container>
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-bold text-brand-900">Website Development</h1>
            <p className="text-xl text-muted-foreground">
              We engineer blazing-fast, secure, and accessible websites tailored to your business goals.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-brand-900 mb-4">Our Tech Stack</h2>
                <div className="flex flex-wrap gap-3">
                  {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'].map(tech => (
                    <span key={tech} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-brand-900 mb-6">Key Benefits</h2>
                <ul className="space-y-4">
                  {[
                    'Exceptional performance and Core Web Vitals',
                    'Built-in SEO optimization',
                    'Responsive design for all devices',
                    'High security standards',
                    'Scalable architecture'
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-accent-500 shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-brand-900">Common Use Cases</h2>
              <div className="grid gap-4">
                {[
                  { title: 'Corporate Websites', desc: 'Professional online presence for established enterprises.' },
                  { title: 'E-commerce Platforms', desc: 'High-conversion online stores with custom workflows.' },
                  { title: 'Web Applications', desc: 'Complex, interactive platforms serving thousands of users.' },
                  { title: 'B2B Portals', desc: 'Secure environments for partner and vendor collaboration.' }
                ].map((useCase, i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2">{useCase.title}</h3>
                      <p className="text-sm text-muted-foreground">{useCase.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-brand-900 text-white text-center">
        <Container>
          <div className="py-12 max-w-2xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Ready to Elevate Your Web Presence?</h2>
            <Link href="/contact">
              <Button variant="accent" className="px-8 py-6 text-lg">
                Start Your Website Project
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
