import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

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

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
