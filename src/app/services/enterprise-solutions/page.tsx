import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Card, CardContent } from '@/components/ui/card';
import { COMPANY } from '@/lib/constants';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: `Enterprise Solutions | ${COMPANY.name}`,
  description: 'Custom ERPs, APIs, cloud infrastructure, and DevOps solutions for enterprise scale.',
};

export default function EnterpriseSolutionsPage() {
  return (
    <main>
      <Section className="bg-brand-50 pt-20 pb-16">
        <Container>
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-bold text-brand-900">Enterprise Solutions</h1>
            <p className="text-xl text-muted-foreground">
              Robust, scalable, and secure architecture designed to streamline your most complex operations.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-brand-900 mb-4">Capabilities</h2>
                <div className="flex flex-wrap gap-3">
                  {['Cloud Infrastructure', 'DevOps & CI/CD', 'Microservices', 'Custom ERPs', 'API Gateways'].map(tech => (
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
                    'High availability and zero downtime deployment',
                    'Elastic scalability to handle traffic spikes',
                    'Enterprise-grade security and compliance',
                    'Seamless system integration',
                    'Automated workflows and reduced manual overhead'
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
                  { title: 'Custom ERP Development', desc: 'Unified platforms to manage resources, supply chain, and finances.' },
                  { title: 'System Modernization', desc: 'Migrating legacy monoliths to agile microservices architectures.' },
                  { title: 'Data Pipelines', desc: 'Real-time data processing and robust analytics infrastructure.' },
                  { title: 'B2B API Integrations', desc: 'Secure data exchange gateways for external partners.' }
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
            <h2 className="text-3xl font-bold">Ready to Scale Your Infrastructure?</h2>
            <Link href="/contact">
              <Button variant="accent" className="px-8 py-6 text-lg">
                Discuss Enterprise Needs
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
