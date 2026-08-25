import Link from "next/link";
import Hero from "@/components/sections/hero";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  DEVELOPMENT_PROCESS,
  TECH_STACK,
  WEBSITE_PRICING_TIERS,
} from "@/lib/constants";
import {
  Globe,
  Smartphone,
  Server,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Brain,
  Sprout,
  Rocket,
  Sparkles,
  Layers,
} from "lucide-react";

export default async function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Services Overview Grid */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-brand-900">
              Enterprise-Grade Services
            </h2>
            <p className="text-brand-600 text-lg max-w-2xl mx-auto">
              Comprehensive digital solutions engineered for scale, performance,
              and security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Globe,
                title: "Website Development",
                description:
                  "High-performance, scalable web applications built with modern architectures.",
                href: "/services/website-development",
              },
              {
                icon: Smartphone,
                title: "App Development",
                description:
                  "Native and cross-platform mobile experiences that engage and retain users.",
                href: "/services/app-development",
              },
              {
                icon: Server,
                title: "Enterprise Solutions",
                description:
                  "Custom software, ERP integrations, and cloud infrastructure optimization.",
                href: "/services/enterprise-solutions",
              },
              {
                icon: Lightbulb,
                title: "Digital Consulting",
                description:
                  "Strategic guidance to navigate digital transformation and tech adoption.",
                href: "/services/digital-consulting",
              },
            ].map((service) => (
              <Card
                key={service.title}
                className="group hover:border-brand-500 transition-colors flex flex-col"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center mb-4 text-brand-900 group-hover:bg-brand-900 group-hover:text-white transition-colors">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-display">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto pt-4 border-t border-brand-100">
                  <Link
                    href={service.href}
                    className="text-brand-700 hover:text-brand-900 font-medium inline-flex items-center text-sm"
                  >
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-brand-50 border-y border-brand-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-brand-900">
              How We Work
            </h2>
            <p className="text-brand-600 text-lg max-w-2xl mx-auto">
              Our proven methodology ensures predictable delivery and
              exceptional quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEVELOPMENT_PROCESS.map((step) => (
              <div
                key={step.step}
                className="relative pl-6 border-l-2 border-brand-200 hover:border-brand-500 transition-colors pb-8"
              >
                <div className="absolute w-8 h-8 bg-brand-900 text-white rounded-full flex items-center justify-center font-bold text-sm -left-[17px] top-0 ring-4 ring-brand-50">
                  {step.step}
                </div>
                <div className="pt-1">
                  <h3 className="text-xl font-bold font-display mb-2 text-brand-900">
                    {step.title}
                  </h3>
                  <p className="text-brand-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-brand-900">
              Technology We Work With
            </h2>
            <p className="text-brand-600 text-lg max-w-2xl mx-auto">
              Leveraging the best tools to build future-proof solutions.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {TECH_STACK.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-200 bg-brand-50 text-sm font-medium text-brand-900 hover:bg-brand-100 transition-colors"
              >
                {tech.name}
                <span className="text-xs text-brand-400">· {tech.category}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals Section */}
      <section className="py-20 bg-brand-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Trusted &amp; Recognized
              </h2>
              <p className="text-brand-200 text-lg leading-relaxed">
                BRC STAR is committed to transparency, compliance, and excellence as a DPIIT-recognized technology group building products and digital solutions across India. Our official recognitions validate
                our business model and growth trajectory.
              </p>
            </div>
            <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card className="bg-brand-800 border-brand-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <CheckCircle2 className="text-accent-500 w-5 h-5" />
                    DPIIT Recognized
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-brand-200">
                    Officially recognized by the Department for Promotion of
                    Industry and Internal Trade as a verified startup.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-brand-800 border-brand-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <CheckCircle2 className="text-accent-500 w-5 h-5" />
                    iStart Incubated
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-brand-200">
                    Proudly incubated under the iStart Rajasthan initiative,
                    fostering innovation and entrepreneurship.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* BRC STAR Ecosystem Section */}
      <section className="py-24 bg-brand-50 border-t border-brand-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-brand-900">
              Explore the BRC STAR Ecosystem
            </h2>
            <p className="text-brand-600 text-lg max-w-2xl mx-auto">
              A technology-driven group building digital products, AI platforms, and enterprise solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "BRC STAR",
                desc: "Group & Parent Brand",
                url: "https://brcstar.in",
                icon: Globe,
                status: "Live",
              },
              {
                name: "BRC STAR Technology",
                desc: "Technology & Engineering",
                url: "https://tech.brcstar.in/",
                icon: Server,
                status: "Live",
              },
              {
                name: "BRC STAR Apps",
                desc: "Applications & Platforms",
                url: "https://app.brcstar.in/",
                icon: Smartphone,
                status: "Live",
              },
              {
                name: "BizGuru AI",
                desc: "AI Business Intelligence",
                url: "https://bizguru.brcstar.in/",
                icon: Brain,
                status: "Live",
              },
              {
                name: "Kisaan AI",
                desc: "AI for Agriculture",
                url: "https://kisan.brcstar.in/",
                icon: Sprout,
                status: "Live",
              },
              {
                name: "Funding AI",
                desc: "Funding & Startup Intelligence",
                url: "https://fundingai.brcstar.in/",
                icon: Rocket,
                status: "Live",
              },
              {
                name: "BRC STAR Digital",
                desc: "Digital Solutions",
                url: "#",
                icon: Sparkles,
                status: "Coming Soon",
              },
              {
                name: "BRC STAR Partner",
                desc: "Partner Network",
                url: "#",
                icon: Layers,
                status: "Planned",
              },
            ].map((item) => (
              <div
                key={item.name}
                className={`bg-white border rounded-2xl hover:shadow-md transition flex flex-col overflow-hidden ${
                  item.status !== "Live" ? "opacity-75" : ""
                }`}
              >
                <div className="h-2 bg-gradient-to-r from-brand-500 to-accent-500"></div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center text-brand-900">
                      <item.icon className="w-5 h-5" />
                    </div>
                    {item.status === "Live" ? (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        Live
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-brand-100 text-brand-600 rounded-full">
                        {item.status}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-brand-900 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-sm text-brand-600 mb-6 flex-1">
                    {item.desc}
                  </p>
                  <div className="mt-auto">
                    {item.status === "Live" ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-600 hover:text-accent-700 font-medium inline-flex items-center text-sm"
                      >
                        Visit Platform <ArrowRight className="w-4 h-4 ml-1" />
                      </a>
                    ) : (
                      <span className="text-brand-400 font-medium text-sm inline-flex items-center">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-brand-900">
              Investment Tiers
            </h2>
            <p className="text-brand-600 text-lg max-w-2xl mx-auto">
              Transparent, scalable pricing tailored to your business maturity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {WEBSITE_PRICING_TIERS.slice(0, 3).map((tier) => (
              <Card
                key={tier.name}
                className={`flex flex-col relative overflow-hidden ${
                  tier.popular ? "border-accent-500 shadow-lg ring-1 ring-accent-500" : ""
                }`}
              >
                {tier.popular && (
                  <div className="absolute top-0 right-0 bg-accent-500 text-brand-900 text-xs font-bold px-3 py-1 rounded-bl-lg">
                    RECOMMENDED
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-display text-2xl text-brand-900">
                    {tier.name}
                  </CardTitle>
                  <CardDescription className="h-10 line-clamp-2">
                    {tier.description}
                  </CardDescription>
                  <div className="mt-4 text-xl font-bold font-display text-brand-900">
                    {tier.price}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.slice(0, 5).map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start text-sm text-brand-600"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2 text-accent-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {tier.features.length > 5 && (
                      <li className="text-sm text-brand-400 italic">
                        + {tier.features.length - 5} more features
                      </li>
                    )}
                  </ul>
                </CardContent>
                <CardFooter className="pt-6">
                  <Link href="/pricing" className="w-full">
                    <Button
                      className="w-full"
                      variant={tier.popular ? "accent" : "outline"}
                    >
                      View Details
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/pricing">
              <Button
                variant="ghost"
                className="text-brand-700 hover:text-brand-900"
              >
                View Full Pricing Guide <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-900 text-white text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Ready to Build Something Great?
          </h2>
          <p className="text-brand-200 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how our technical expertise can solve your
            business challenges and accelerate your digital journey.
          </p>
          <Link href="/contact">
            <Button
              variant="accent"
              size="lg"
              className="h-14 px-10 text-lg font-semibold"
            >
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
