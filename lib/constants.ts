import { 
  Palette, 
  Video, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle, 
  Lock, 
  MessageCircle,
  Twitter,
  Linkedin,
  Instagram,
  type LucideIcon
} from "lucide-react";

// Navigation Links
export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Why TrustHive", href: "/why-trusthive" },
  { label: "Clients", href: "/clients" },
  { label: "Book", href: "/book" },
  { label: "Contact", href: "/contact" },
];

// Services Data
export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}

export const services: Service[] = [
  {
    slug: "graphic-design",
    title: "Graphic Design",
    description: "Logos, branding, and social designs handled by verified designers.",
    icon: Palette,
    deliverables: [
      "Logo design & brand identity",
      "Social media graphics",
      "Marketing collateral",
    ],
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    description: "Clean, modern edits for ads, reels, YouTube, and campaigns.",
    icon: Video,
    deliverables: [
      "Ad & promotional videos",
      "YouTube content editing",
      "Social media reels",
    ],
  },
  {
    slug: "animation",
    title: "Animation",
    description: "Motion graphics and animated explainers that convert.",
    icon: Sparkles,
    deliverables: [
      "Motion graphics",
      "Animated explainers",
      "Logo animations",
    ],
  },
];

// Trust Pillars Data
export interface TrustPillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const trustPillars: TrustPillar[] = [
  {
    icon: ShieldCheck,
    title: "Verified Freelancers",
    description: "Every freelancer is vetted for skills, reliability, and professionalism.",
  },
  {
    icon: CheckCircle,
    title: "Quality Control",
    description: "We review all deliverables before they reach you.",
  },
  {
    icon: Lock,
    title: "Secure Process",
    description: "Safe payments and protected project management.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description: "Single point of contact with regular updates.",
  },
];

// Trust Badges for Hero
export const trustBadges: string[] = [
  "Verified Talent",
  "Quality-Controlled Delivery",
  "Clear Communication",
];

// Trust Metrics
export interface TrustMetric {
  label: string;
  value: string;
}

export const trustMetrics: TrustMetric[] = [
  { label: "Avg. response time", value: "< 2 hours" },
  { label: "On-time delivery", value: "95%+" },
  { label: "Repeat client rate", value: "87%" },
];

// FAQ Data
export interface FAQItem {
  question: string;
  answer: string;
}

export const whyTrustHiveFAQs: FAQItem[] = [
  {
    question: "Why not hire directly?",
    answer: "Direct hiring comes with risks: unverified skills, communication issues, and no quality oversight. TrustHive eliminates these risks by vetting freelancers and managing the entire process.",
  },
  {
    question: "How do you verify freelancers?",
    answer: "We conduct portfolio reviews, skill assessments, test projects, and reference checks. Only freelancers who meet our quality standards join our network.",
  },
  {
    question: "What if I'm not satisfied?",
    answer: "We offer revision rounds and work with you until you're happy. If issues persist, we'll reassign the project to another verified freelancer at no extra cost.",
  },
  {
    question: "How fast can we start?",
    answer: "Most projects can begin within 24-48 hours after our initial call. We maintain a ready pool of verified freelancers for quick turnaround.",
  },
];

// Testimonials Data
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: "TrustHive transformed how we handle creative work. No more vetting freelancers ourselves—they deliver quality every time.",
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechStart Inc.",
  },
  {
    quote: "The peace of mind knowing every project is quality-controlled is invaluable. Our turnaround times have improved dramatically.",
    name: "Michael Chen",
    role: "Founder",
    company: "GrowthLabs",
  },
  {
    quote: "Finally, a service that understands the importance of clear communication. TrustHive keeps us in the loop at every step.",
    name: "Emily Rodriguez",
    role: "Creative Lead",
    company: "BrandForward",
  },
];

// Social Links
export interface SocialLink {
  platform: string;
  href: string;
  icon: LucideIcon;
}

export const socialLinks: SocialLink[] = [
  { platform: "Twitter", href: "https://twitter.com/trusthive", icon: Twitter },
  { platform: "LinkedIn", href: "https://linkedin.com/company/trusthive", icon: Linkedin },
  { platform: "Instagram", href: "https://instagram.com/trusthive", icon: Instagram },
];

// Footer Links
export interface FooterLink {
  label: string;
  href: string;
}

export const footerLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Why TrustHive", href: "/why-trusthive" },
  { label: "Clients", href: "/clients" },
  { label: "Book a Call", href: "/book" },
  { label: "Contact", href: "/contact" },
];

// Site Metadata
export const siteConfig = {
  name: "TrustHive",
  description: "Connecting Clients with Verified Trusted Freelancers. We help businesses avoid scams and get reliable freelance services—fast, safely, and with clear communication.",
  url: "https://trusthive.com",
  contactEmail: "hello@trusthive.com",
};

// Hero Content
export const heroContent = {
  headline: "TrustHive – Connecting Clients with Verified Trusted Freelancers",
  subheadline: "We help businesses avoid scams and get reliable freelance services—fast, safely, and with clear communication.",
  primaryCTA: { label: "Book a Free Call", href: "/book" },
  secondaryCTA: { label: "Explore Services", href: "/services" },
};

// CTA Band Content
export const ctaBandContent = {
  title: "Ready to get reliable freelancers without the risk?",
  primaryCTA: { label: "Book a Meeting", href: "/book" },
  secondaryCTA: { label: "Schedule a Call", href: "/book" },
};

// How It Works Steps
export interface HowItWorksStep {
  title: string;
  bullets: string[];
}

export const howItWorksSteps: HowItWorksStep[] = [
  {
    title: "Client",
    bullets: ["Share your goal & budget"],
  },
  {
    title: "TrustHive",
    bullets: ["We match + verify + manage"],
  },
  {
    title: "Verified Freelancer",
    bullets: ["Delivers quality work with oversight"],
  },
];

// About Page Mission Values
export const missionValues: string[] = [
  "Trust and transparency in every interaction",
  "Quality over quantity in our freelancer network",
  "Clear communication as the foundation of success",
  "Client satisfaction through rigorous quality control",
  "Building long-term partnerships, not one-time transactions",
];
