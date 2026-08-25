import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Card, CardContent } from '@/components/ui/card';
import { COMPANY } from '@/lib/constants';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: `Digital Consulting | ${COMPANY.name}`,
  description: 'Strategic tech stack evaluation, digital transformation strategy, and architecture review consulting.',
};

export default function DigitalConsultingPage() {
  return (
    <main>
      <Section className="bg-brand-50 pt-20 pb-16">
        <Container>
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-bold text-brand-900">Digital Consulting</h1>
            <p className="text-xl text-muted-foreground">
              Actionable insights and strategic roadmaps to navigate your digital transformation journey.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-brand-900 mb-4">Our Expertise</h2>
                <div className="flex flex-wrap gap-3">
                  {['Tech Stack Evaluation', 'Architecture Review', 'Digital Strategy', 'Process Automation', 'Security Audits'].map(tech => (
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
                    'Clear, actionable technology roadmaps',
                    'Risk mitigation and technical debt reduction',
                    'Optimized infrastructure costs',
                    'Alignment of IT strategy with business goals',
                    'Future-proof technology selection'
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
              <h2 className="text-3xl font-bold text-brand-900">Common Engagements</h2>
              <div className="grid gap-4">
                {[
                  { title: 'Tech Stack Modernization', desc: 'Evaluating legacy systems and planning phased upgrades.' },
                  { title: 'Architecture Assessment', desc: 'In-depth review of existing systems for scalability and security flaws.' },
                  { title: 'Digital Transformation', desc: 'Guiding organizations through comprehensive digital paradigm shifts.' },
                  { title: 'Vendor & Tool Selection', desc: 'Unbiased evaluation of third-party software and cloud providers.' }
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
            <h2 className="text-3xl font-bold">Need Expert Guidance?</h2>
            <Link href="/contact">
              <Button variant="accent" className="px-8 py-6 text-lg">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
