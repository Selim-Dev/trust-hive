import type { Metadata } from "next";
import { ShieldCheck, CheckCircle, MessageCircle, CreditCard, Clock, TrendingUp, Users } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig, whyTrustHiveFAQs, trustMetrics } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Why TrustHive | ${siteConfig.name}`,
  description: "Discover why businesses trust TrustHive: verified freelancers, quality control, clear communication, and secure payments.",
  openGraph: {
    title: `Why TrustHive | ${siteConfig.name}`,
    description: "Discover why businesses trust TrustHive: verified freelancers, quality control, clear communication, and secure payments.",
    url: `${siteConfig.url}/why-trusthive`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Why TrustHive | ${siteConfig.name}`,
    description: "Discover why businesses trust TrustHive: verified freelancers, quality control, clear communication, and secure payments.",
  },
};

const processSteps = [
  {
    icon: ShieldCheck,
    title: "Freelancer Verification",
    description: "Every freelancer goes through our rigorous vetting process before joining our network.",
    steps: [
      "Portfolio review and skill assessment",
      "Test project evaluation",
      "Reference and background checks",
      "Ongoing performance monitoring",
    ],
  },
  {
    icon: CheckCircle,
    title: "Quality Control",
    description: "We review every deliverable before it reaches you to ensure it meets our standards.",
    steps: [
      "Internal quality review process",
      "Feedback integration before delivery",
      "Revision management",
      "Final approval workflow",
    ],
  },
  {
    icon: MessageCircle,
    title: "Communication Handling",
    description: "Single point of contact with regular updates keeps you informed without the hassle.",
    steps: [
      "Dedicated project manager",
      "Regular progress updates",
      "Clear milestone tracking",
      "Quick response times",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Safety",
    description: "Secure payment processing with milestone-based releases protects your investment.",
    steps: [
      "Escrow-style payment protection",
      "Milestone-based releases",
      "Transparent pricing",
      "Money-back guarantee",
    ],
  },
];

const metricIcons = [Clock, TrendingUp, Users];

export default function WhyTrustHivePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Why TrustHive?
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We&apos;ve built a system that eliminates the risks of hiring freelancers while delivering exceptional results every time.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={index} className="overflow-hidden">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                        <p className="text-muted-foreground mt-1">{step.description}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 ml-16">
                      {step.steps.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Our Track Record
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {trustMetrics.map((metric, index) => {
              const Icon = metricIcons[index % metricIcons.length];
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-primary mb-2">{metric.value}</p>
                    <p className="text-muted-foreground">{metric.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {whyTrustHiveFAQs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </main>
  );
}
