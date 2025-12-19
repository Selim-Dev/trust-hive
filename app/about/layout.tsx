import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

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

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
