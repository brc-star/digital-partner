import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Card, CardContent } from '@/components/ui/card';
import { COMPANY } from '@/lib/constants';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: `App Development | ${COMPANY.name}`,
  description: 'Native and cross-platform mobile app development services leveraging React Native and Flutter.',
};

export default function AppDevelopmentPage() {
  return (
    <main>
      <Section className="bg-brand-50 pt-20 pb-16">
        <Container>
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-bold text-brand-900">App Development</h1>
            <p className="text-xl text-muted-foreground">
              We design and build engaging mobile applications that captivate users across iOS and Android.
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
                  {['React Native', 'Flutter', 'iOS / Swift', 'Android / Kotlin', 'Firebase'].map(tech => (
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
                    'Seamless native-like performance',
                    'Cross-platform efficiency',
                    'Intuitive and modern UI/UX',
                    'Robust offline capabilities',
                    'Secure data handling and storage'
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
                  { title: 'Consumer Apps', desc: 'B2C applications designed for maximum user engagement and retention.' },
                  { title: 'Internal Tools', desc: 'Mobile solutions optimizing field operations and employee productivity.' },
                  { title: 'M-Commerce', desc: 'Mobile storefronts creating frictionless shopping experiences.' },
                  { title: 'On-Demand Services', desc: 'Real-time platforms connecting service providers with customers.' }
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
            <h2 className="text-3xl font-bold">Ready to Build Your Mobile App?</h2>
            <Link href="/contact">
              <Button variant="accent" className="px-8 py-6 text-lg">
                Start Your App Project
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
