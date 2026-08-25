import { Metadata } from "next";
import Link from "next/link";
import PricingComparison from "@/components/sections/pricing-comparison";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing | BRC STAR",
  description: "Transparent pricing plans for website and mobile app development.",
};

export default function PricingPage() {
  return (
    <main>
      <section className="pt-24 pb-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Invest in your digital future with plans designed to scale with your business.
          </p>
        </div>
      </section>

      <PricingComparison />

      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Are there any hidden fees?</h3>
              <p className="text-gray-600">No, our pricing is fully transparent. The price you see is the price you pay for the stated features. Additional custom features will be quoted separately before work begins.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Do you offer maintenance plans?</h3>
              <p className="text-gray-600">Yes, we offer ongoing maintenance and support plans to keep your digital assets secure, up-to-date, and performing optimally.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Need a Custom Quote?</h2>
          <p className="text-lg text-brand-200 mb-8 max-w-2xl mx-auto">
            Have a unique project that doesn't fit into our standard packages? Contact our enterprise team for a tailored solution.
          </p>
          <Link href="/contact">
            <Button variant="accent" size="lg" className="px-8 py-6 text-lg">
              Contact Sales
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
