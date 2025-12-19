"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface SocialProofSectionProps {
  className?: string;
}

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Client logos
const clientLogos = [
  { name: "TechStart Inc.", src: "/logo-1.png" },
  { name: "GrowthLabs", src: "/logo-2.png" },
  { name: "BrandForward", src: "/logo-3.png" },
  { name: "InnovateCo", src: "/logo-4.png" },
  { name: "DigitalFirst", src: "/logo-5.png" },
  { name: "ScaleUp", src: "/logo-6.png" },
];

export function SocialProofSection({ className }: SocialProofSectionProps) {
  return (
    <section
      className={cn("section-padding relative overflow-hidden", className)}
      aria-labelledby="social-proof-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      
      <div className="container-custom relative">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div className="text-center max-w-3xl mx-auto" variants={fadeInUp}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-semibold mb-6">
              Social Proof
            </span>
            <h2 id="social-proof-heading" className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-white">
              Trusted by{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                Growing Businesses
              </span>
            </h2>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Join the companies that rely on TrustHive for quality creative work.
            </p>
          </motion.div>

          {/* Client Logo Grid */}
          <motion.div
            className="mt-12 md:mt-16"
            variants={fadeInUp}
            transition={{ delay: 0.1 }}
          >
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {clientLogos.map((client, index) => (
                <motion.div
                  key={client.name}
                  className="group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex items-center justify-center p-4 h-20 w-32">
                    <Image
                      src={client.src}
                      alt={client.name}
                      width={100}
                      height={50}
                      className="object-contain max-h-12 w-auto opacity-60 group-hover:opacity-100 transition-opacity brightness-0 invert group-hover:brightness-100 group-hover:invert-0"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Testimonials */}
          <motion.div
            className="mt-20"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-center text-xl font-semibold mb-10 text-white/90">
              What Our Clients Say
            </h3>
            <div className="grid gap-6 lg:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  className="group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="h-full bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                    {/* Quote icon */}
                    <Quote className="w-10 h-10 text-primary/50 mb-4" />
                    
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    
                    {/* Quote */}
                    <blockquote className="text-white/90 leading-relaxed mb-6">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    
                    {/* Author */}
                    <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{testimonial.name}</p>
                        <p className="text-sm text-white/60">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
