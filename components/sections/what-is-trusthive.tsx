"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users, Shield, Zap } from "lucide-react";
import { howItWorksSteps } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface WhatIsTrustHiveSectionProps {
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
      staggerChildren: 0.15,
    },
  },
};

const stepIcons = [Users, Shield, Zap];
const stepColors = [
  "from-blue-500 to-cyan-500",
  "from-primary to-blue-600",
  "from-violet-500 to-purple-600",
];

export function WhatIsTrustHiveSection({ className }: WhatIsTrustHiveSectionProps) {
  return (
    <section
      className={cn("section-padding gradient-bg relative overflow-hidden", className)}
      aria-labelledby="what-is-trusthive-heading"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
      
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
              How It Works
            </span>
            <h2 id="what-is-trusthive-heading" className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              What is{" "}
              <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                TrustHive?
              </span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              TrustHive acts as a trusted middle layer between you and freelancers. 
              We verify talent, manage projects, and ensure quality—so you get reliable 
              results without the usual risks of hiring directly.
            </p>
          </motion.div>

          {/* How It Works Flow */}
          <motion.div
            className="mt-16 md:mt-20"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-8 relative">
              {/* Connection lines - desktop only */}
              <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 -translate-y-1/2 z-0" />
              
              {howItWorksSteps.map((step, index) => {
                const Icon = stepIcons[index];
                return (
                  <motion.div
                    key={step.title}
                    className="relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <div className="group relative bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                      {/* Step number */}
                      <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
                        <span className={`text-sm font-bold bg-gradient-to-r ${stepColors[index]} bg-clip-text text-transparent`}>
                          0{index + 1}
                        </span>
                      </div>
                      
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stepColors[index]} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                      <ul className="space-y-2">
                        {step.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-muted-foreground flex items-center gap-2"
                          >
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${stepColors[index]}`} />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Arrow for mobile */}
                    {index < howItWorksSteps.length - 1 && (
                      <div className="flex justify-center my-4 md:hidden">
                        <ArrowRight className="w-6 h-6 text-primary/40 rotate-90" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
