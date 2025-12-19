import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Briefcase, Rocket, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig, testimonials } from "@/lib/constants";
import { TestimonialCard } from "@/components/cards/testimonial-card";

export const metadata: Metadata = {
  title: `Our Clients | ${siteConfig.name}`,
  description: "See who trusts TrustHive for their creative needs. From startups to enterprises, we deliver quality work for businesses of all sizes.",
  openGraph: {
    title: `Our Clients | ${siteConfig.name}`,
    description: "See who trusts TrustHive for their creative needs. From startups to enterprises.",
    url: `${siteConfig.url}/clients`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Our Clients | ${siteConfig.name}`,
    description: "See who trusts TrustHive for their creative needs. From startups to enterprises.",
  },
};

const clientTypes = [
  {
    icon: Rocket,
    title: "Startups",
    description: "Fast-moving teams that need quality creative work without the overhead of hiring full-time designers.",
  },
  {
    icon: Building2,
    title: "Enterprises",
    description: "Large organizations looking for reliable creative partners to supplement their in-house teams.",
  },
  {
    icon: Briefcase,
    title: "Agencies",
    description: "Marketing and creative agencies that need trusted freelancers to handle overflow work.",
  },
  {
    icon: Store,
    title: "Small Businesses",
    description: "Local businesses and entrepreneurs who want professional creative work at accessible prices.",
  },
];

const clientLogos = [
  "TechStart Inc.",
  "GrowthLabs",
  "BrandForward",
  "InnovateCo",
  "DigitalFirst",
  "CreativeEdge",
];

export default function ClientsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Our Clients
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We&apos;re proud to work with businesses of all sizes, from ambitious startups to established enterprises.
          </p>
        </div>
      </section>

      {/* Client Types */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Who We Work With
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {clientTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Trusted By
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 bg-background rounded-lg border h-24"
              >
                <span className="font-semibold text-muted-foreground">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            What Our Clients Say
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to join our client roster?
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Let&apos;s discuss how TrustHive can help your business grow.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/book">Book a Free Call</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
