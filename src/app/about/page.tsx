import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: `About Us | ${COMPANY.name}`,
  description: 'Learn about BRC STAR, our mission, and our values.',
};

export default function AboutPage() {
  return (
    <main>
      <Section className="bg-brand-50 pt-20 pb-16">
        <Container>
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-bold text-brand-900">About {COMPANY.name}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Based in Surat, Gujarat, {COMPANY.name} is a business division of the BRC STAR Group. We are a premier digital agency focused on delivering 
              innovative, high-quality, and scalable technology solutions. We empower businesses 
              to thrive in a digital-first world through exceptional software development and strategic consulting.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Badge variant="success">DPIIT Recognized</Badge>
              <Badge variant="info">iStart Rajasthan Incubated</Badge>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-12 p-6 bg-gray-50 rounded-xl border border-gray-100 max-w-3xl">
            <h3 className="text-xl font-semibold text-brand-900 mb-2">Company Information</h3>
            <p className="text-sm text-muted-foreground">
              {COMPANY.name} Digital Partner is legally registered and operates under the entity name <strong>{COMPANY.legalName}</strong>. We function as a specialized division within the broader ecosystem of the BRC STAR Group.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-brand-900">Our Technology Philosophy</h2>
              <p className="text-muted-foreground">
                We believe in leveraging modern, enterprise-grade technology stacks to build resilient 
                and forward-thinking products. Our approach ensures that the solutions we craft are not 
                only performant and secure but also adaptable to the ever-changing digital landscape.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Transparency</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Open communication and clear processes at every step.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Uncompromising standards in design, code, and delivery.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Innovation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Embracing the latest technologies to solve complex problems.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Client-First</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Your success is the true measure of our success.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-gray-50">
        <Container>
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-brand-900">Our Team</h2>
            <p className="text-muted-foreground">
              [Team profiles are coming soon]
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="bg-brand-900 text-white rounded-2xl p-12 text-center max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Ready to Work With Us?</h2>
            <p className="text-brand-50 max-w-xl mx-auto">
              Let's collaborate to turn your vision into a reality with cutting-edge technology.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <Button variant="accent" className="px-8 py-6 text-lg">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
