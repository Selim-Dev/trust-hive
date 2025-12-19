import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Calendar, Clock, Shield } from "lucide-react";
import { BookingTabs } from "@/components/forms/booking-tabs";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Book a Call or Meeting | ${siteConfig.name}`,
  description: "Schedule a free consultation with TrustHive. Book a call or meeting to discuss your creative project needs.",
  openGraph: {
    title: `Book a Call or Meeting | ${siteConfig.name}`,
    description: "Schedule a free consultation with TrustHive. Book a call or meeting to discuss your creative project needs.",
    url: `${siteConfig.url}/book`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Book a Call or Meeting | ${siteConfig.name}`,
    description: "Schedule a free consultation with TrustHive. Book a call or meeting to discuss your creative project needs.",
  },
};

const benefits = [
  {
    icon: Phone,
    title: "Free Consultation",
    description: "No obligation, no pressure. Just a friendly chat about your needs.",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "We&apos;ll get back to you within 24 hours of your booking.",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Choose a time that works best for your schedule.",
  },
  {
    icon: Shield,
    title: "No Commitment",
    description: "Learn about our services with zero strings attached.",
  },
];

export default function BookPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <Image
          src="/secondary-hero.jpg"
          alt=""
          fill
          priority
          className="object-cover z-0"
          sizes="100vw"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-primary/40" />
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-20">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white">
            Let&apos;s Talk
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            Book a free consultation to discuss your project. We&apos;ll help you understand how TrustHive can deliver the creative work you need.
          </p>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Booking Form */}
            <div>
              <Card>
                <CardContent className="p-6 md:p-8">
                  <BookingTabs />
                </CardContent>
              </Card>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-2xl font-bold mb-6">What to Expect</h2>
              <div className="space-y-6">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{benefit.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 p-6 bg-muted/30 rounded-lg border">
                <h3 className="font-semibold mb-2">During our call, we&apos;ll:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Learn about your project goals and timeline</li>
                  <li>• Discuss which services best fit your needs</li>
                  <li>• Explain our process and quality guarantees</li>
                  <li>• Answer any questions you have</li>
                  <li>• Provide a rough estimate if applicable</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
