import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { WhatIsTrustHiveSection } from "@/components/sections/what-is-trusthive";
import { ServicesOverviewSection } from "@/components/sections/services-overview";
import { TrustPillarsSection } from "@/components/sections/trust-pillars";
import { SocialProofSection } from "@/components/sections/social-proof";
import { CTABandSection } from "@/components/sections/cta-band";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${siteConfig.name} – Connecting Clients with Verified Trusted Freelancers`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} – Connecting Clients with Verified Trusted Freelancers`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} – Connecting Clients with Verified Trusted Freelancers`,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhatIsTrustHiveSection />
      <ServicesOverviewSection />
      <TrustPillarsSection />
      <SocialProofSection />
      <CTABandSection />
    </>
  );
}
