import type { Metadata } from "next";
import { Target, Users, Heart, Shield, Handshake } from "lucide-react";
import { siteConfig, missionValues } from "@/lib/constants";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description: "Learn about TrustHive's mission to connect clients with verified, trusted freelancers. Discover our values and commitment to quality.",
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description: "Learn about TrustHive's mission to connect clients with verified, trusted freelancers.",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `About Us | ${siteConfig.name}`,
    description: "Learn about TrustHive's mission to connect clients with verified, trusted freelancers.",
  },
};

const valueIcons = [Heart, Shield, Users, Target, Handshake];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            About TrustHive
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We&apos;re on a mission to transform how businesses find and work with freelancers—making it safer, simpler, and more reliable.
          </p>
        </div>
      </section>

      {/* What is TrustHive Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">What is TrustHive?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-4">
              TrustHive was born from a simple observation: businesses struggle to find reliable freelancers, and talented freelancers struggle to find trustworthy clients. The freelance marketplace is filled with uncertainty—unverified skills, communication breakdowns, and quality inconsistencies.
            </p>
            <p className="mb-4">
              We created TrustHive to be the trusted middle layer that solves these problems. We carefully vet every freelancer in our network, manage all communications, and ensure quality control on every deliverable. When you work with TrustHive, you&apos;re not just hiring a freelancer—you&apos;re getting a dedicated partner committed to your project&apos;s success.
            </p>
            <p>
              Our team has decades of combined experience in creative services, project management, and client relations. We understand both sides of the equation, which is why we&apos;ve built a platform that works for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Exist Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Why We Exist</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-4">
              Too many businesses have been burned by unreliable freelancers. Missed deadlines, poor communication, subpar work—these experiences create distrust and hesitation. Meanwhile, talented freelancers struggle to stand out in a crowded marketplace where anyone can claim expertise.
            </p>
            <p>
              TrustHive bridges this gap. We take on the risk so you don&apos;t have to. Every freelancer in our network has been thoroughly vetted, and every project is managed with care. We&apos;re not just a platform—we&apos;re your partner in getting great work done.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Our Mission & Values</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Everything we do is guided by these core principles:
          </p>
          <ul className="space-y-4">
            {missionValues.map((value, index) => {
              const Icon = valueIcons[index % valueIcons.length];
              return (
                <li
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg pt-1.5">{value}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
