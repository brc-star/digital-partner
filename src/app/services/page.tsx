import { Metadata } from 'next';
import Link from 'next/link';
import { Globe, Smartphone, Server, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Our Services | ${COMPANY.name}`,
  description: 'Explore our range of digital services including website development, app development, enterprise solutions, and digital consulting.',
};

const SERVICES = [
  {
    title: 'Website Development',
    description: 'High-performance, responsive websites built with modern frameworks to drive engagement.',
    icon: Globe,
    href: '/services/website-development',
  },
  {
    title: 'App Development',
    description: 'Native and cross-platform mobile applications tailored for seamless user experiences.',
    icon: Smartphone,
    href: '/services/app-development',
  },
  {
    title: 'Enterprise Solutions',
    description: 'Custom ERPs, APIs, cloud infrastructure, and DevOps solutions for scalable operations.',
    icon: Server,
    href: '/services/enterprise-solutions',
  },
  {
    title: 'Digital Consulting',
    description: 'Strategic guidance on tech stacks, digital transformation, and architecture review.',
    icon: Lightbulb,
    href: '/services/digital-consulting',
  },
];

export default function ServicesPage() {
  return (
    <main>
      <Section className="bg-brand-50 pt-20 pb-16">
        <Container>
          <div className="max-w-2xl space-y-4">
            <h1 className="text-5xl font-bold text-brand-900">Our Services</h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive digital solutions to accelerate your business growth. From scalable 
              web platforms to strategic tech consulting, we deliver excellence.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="flex flex-col h-full border-border/50 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-brand-100 flex items-center justify-center text-brand-900 mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Link href={service.href}>
                      <Button variant="outline">Learn More</Button>
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-brand-900 text-white mt-12">
        <Container>
          <div className="py-16 text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Not sure which service you need?</h2>
            <p className="text-brand-100">
              Schedule a free consultation with our experts to discuss your requirements and find the best path forward.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <Button variant="accent" className="px-8 py-6 text-lg">
                  Contact Our Experts
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
