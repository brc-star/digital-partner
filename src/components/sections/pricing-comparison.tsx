"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { WEBSITE_PRICING_TIERS, APP_PRICING_TIERS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { PricingTier } from "@/types";

export default function PricingComparison() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Transparent Pricing for Every Stage</h2>
          <p className="text-lg text-gray-600">Choose the perfect plan for your business needs. No hidden fees.</p>
        </div>

        <Tabs defaultValue="website" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-14 bg-white border border-gray-200 shadow-sm rounded-lg p-1">
              <TabsTrigger value="website" className="text-base rounded-md data-[state=active]:bg-brand-900 data-[state=active]:text-white">Website Solutions</TabsTrigger>
              <TabsTrigger value="app" className="text-base rounded-md data-[state=active]:bg-brand-900 data-[state=active]:text-white">App Development</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="website">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {WEBSITE_PRICING_TIERS.map((tier) => (
                <PricingCard key={tier.name} tier={tier} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="app">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {APP_PRICING_TIERS.map((tier) => (
                <PricingCard key={tier.name} tier={tier} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div className={cn(
      "flex flex-col p-8 bg-white rounded-2xl shadow-sm border relative",
      tier.popular ? "border-accent-500 shadow-md transform md:-translate-y-4" : "border-gray-200"
    )}>
      {tier.popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-500 text-brand-900 text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider">
          Most Popular
        </div>
      )}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
        <p className="text-gray-600 h-12">{tier.description}</p>
      </div>
      <div className="mb-8 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold text-gray-900">{tier.price}</span>
      </div>
      <ul className="flex-1 space-y-4 mb-8">
        {tier.features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
      <Link href="/contact" className="w-full mt-auto">
        <Button variant={tier.popular ? "accent" : "outline"} className="w-full py-6 text-lg">
          Choose {tier.name}
        </Button>
      </Link>
    </div>
  );
}
