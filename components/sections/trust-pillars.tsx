"use client";

import { motion } from "framer-motion";
import { trustPillars } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface TrustPillarsSectionProps {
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

const pillarColors = [
  { gradient: "from-emerald-500 to-teal-500", bg: "bg-emerald-500/10" },
  { gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10" },
  { gradient: "from-violet-500 to-purple-500", bg: "bg-violet-500/10" },
  { gradient: "from-amber-500 to-orange-500", bg: "bg-amber-500/10" },
];

export function TrustPillarsSection({ className }: TrustPillarsSectionProps) {
  return (
    <section
      className={cn("section-padding gradient-bg relative overflow-hidden", className)}
      aria-labelledby="trust-pillars-heading"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div className="text-center max-w-3xl mx-auto" variants={fadeInUp}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              Why Choose Us
            </span>
            <h2 id="trust-pillars-heading" className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Why Trust{" "}
              <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                TrustHive?
              </span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              We&apos;ve built our platform on four core pillars that ensure your 
              projects are handled with care and professionalism.
            </p>
          </motion.div>

          {/* Trust Pillars Grid */}
          <motion.div
            className="mt-16 grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            {trustPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const colors = pillarColors[index % pillarColors.length];
              
              return (
                <motion.div
                  key={pillar.title}
                  className="group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="relative h-full bg-white rounded-3xl p-8 border border-slate-200/80 shadow-lg shadow-slate-200/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
                    {/* Decorative gradient line */}
                    <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-20 h-1 rounded-b-full bg-gradient-to-r ${colors.gradient}`} />
                    
                    {/* Icon */}
                    <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" aria-hidden="true" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
