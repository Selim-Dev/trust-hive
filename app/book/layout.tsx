import type { Metadata } from "next";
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

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
