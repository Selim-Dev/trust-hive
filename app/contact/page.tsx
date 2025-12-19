import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.name}`,
  description: "Get in touch with TrustHive. Send us a message or book a call to discuss your creative project needs.",
  openGraph: {
    title: `Contact Us | ${siteConfig.name}`,
    description: "Get in touch with TrustHive. Send us a message or book a call to discuss your creative project needs.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | ${siteConfig.name}`,
    description: "Get in touch with TrustHive. Send us a message or book a call to discuss your creative project needs.",
  },
};

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.contactEmail,
    description: "We'll respond within 24 hours",
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "< 24 hours",
    description: "For all inquiries",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Remote-First",
    description: "Working with clients worldwide",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Have a question or want to learn more? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-6 md:p-8">
                  <h2 className="text-xl font-semibold mb-6">Send us a message</h2>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{info.title}</h3>
                        <p className="text-primary font-medium">{info.value}</p>
                        <p className="text-muted-foreground text-sm mt-1">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Action */}
              <div className="p-6 bg-muted/30 rounded-lg border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Prefer to talk?</h3>
                    <p className="text-muted-foreground text-sm mt-1 mb-4">
                      Skip the form and book a free consultation call instead.
                    </p>
                    <Button asChild>
                      <Link href="/book">Book a Free Call</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
