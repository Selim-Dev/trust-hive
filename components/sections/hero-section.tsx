"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroContent, trustBadges } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface HeroSectionProps {
  className?: string;
}

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};



const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <section
      className={cn(
        "relative min-h-[100vh] flex items-center justify-center overflow-hidden",
        className
      )}
      aria-labelledby="hero-heading"
    >
      {/* Background Image */}
      <Image
        src="/hero.jpg"
        alt=""
        fill
        priority
        className="object-cover z-0"
        sizes="100vw"
      />
      
      {/* Modern gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900/95" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/30 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-violet-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <motion.div
        className="container-custom relative z-20 py-20 md:py-32"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white/90">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Trusted by 500+ businesses worldwide
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1]"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="block">Connect with</span>
            <span className="block mt-2 bg-gradient-to-r from-blue-400 via-primary to-violet-400 bg-clip-text text-transparent">
              Verified Freelancers
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mt-8 text-lg text-white/80 md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed font-light"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {heroContent.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button 
              asChild 
              size="lg" 
              className="min-w-[200px] h-14 text-base font-semibold rounded-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
            >
              <Link href={heroContent.primaryCTA.href} className="flex items-center gap-2">
                {heroContent.primaryCTA.label}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-w-[200px] h-14 text-base font-semibold rounded-full bg-white/5 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 hover:text-white transition-all duration-300 hover:scale-105"
            >
              <Link href={heroContent.secondaryCTA.href} className="flex items-center gap-2">
                <Play className="w-5 h-5" />
                {heroContent.secondaryCTA.label}
              </Link>
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 text-white/70"
              >
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-sm font-medium">{badge}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
