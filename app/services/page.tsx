import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig, services } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Our Services | ${siteConfig.name}`,
  description: "Explore TrustHive's creative services: Graphic Design, Video Editing, and Animation. All delivered by verified freelancers with quality control.",
  openGraph: {
    title: `Our Services | ${siteConfig.name}`,
    description: "Explore TrustHive's creative services: Graphic Design, Video Editing, and Animation.",
    url: `${siteConfig.url}/services`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Our Services | ${siteConfig.name}`,
    description: "Explore TrustHive's creative services: Graphic Design, Video Editing, and Animation.",
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Professional creative services delivered by verified freelancers. Every project is quality-controlled and managed from start to finish.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid gap-8 md:gap-12">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.slug} className="overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3 bg-muted/30 p-8 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-12 h-12 text-primary" />
                      </div>
                    </div>
                    <div className="md:w-2/3 p-6 md:p-8">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-2xl md:text-3xl">{service.title}</CardTitle>
                        <CardDescription className="text-base mt-2">
                          {service.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0">
                        <h4 className="font-semibold mb-3">What you get:</h4>
                        <ul className="space-y-2 mb-6">
                          {service.deliverables.map((deliverable, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <Check className="w-5 h-5 text-primary flex-shrink-0" />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-3">
                          <Button asChild>
                            <Link href="/book">Book a Call</Link>
                          </Button>
                          <Button variant="outline" asChild>
                            <Link href="/book?tab=meeting">Book a Meeting</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to get started?
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Book a free consultation and let&apos;s discuss your project needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/book">Book a Free Call</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
