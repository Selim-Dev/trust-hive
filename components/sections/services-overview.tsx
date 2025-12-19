"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface ServicesOverviewSectionProps {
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

const cardColors = [
  { bg: "from-blue-500/10 to-cyan-500/10", border: "hover:border-blue-500/30", icon: "from-blue-500 to-cyan-500" },
  { bg: "from-primary/10 to-blue-600/10", border: "hover:border-primary/30", icon: "from-primary to-blue-600" },
  { bg: "from-violet-500/10 to-purple-600/10", border: "hover:border-violet-500/30", icon: "from-violet-500 to-purple-600" },
];

export function ServicesOverviewSection({ className }: ServicesOverviewSectionProps) {
  return (
    <section
      className={cn("section-padding relative overflow-hidden", className)}
      aria-labelledby="services-overview-heading"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-100/50 via-transparent to-transparent" />
      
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
              What We Offer
            </span>
            <h2 id="services-overview-heading" className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Our{" "}
              <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              From stunning visuals to engaging videos, our verified freelancers 
              deliver quality creative work tailored to your needs.
            </p>
          </motion.div>

          {/* Service Cards Grid */}
          <motion.div
            className="mt-16 grid gap-6 lg:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              const colors = cardColors[index % cardColors.length];
              
              return (
                <motion.div
                  key={service.slug}
                  className="group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className={`h-full bg-white rounded-3xl p-8 border border-slate-200/80 shadow-lg shadow-slate-200/30 ${colors.border} transition-all duration-300 hover:shadow-xl hover:-translate-y-2`}>
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.icon} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Title & Description */}
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    
                    {/* Deliverables */}
                    <ul className="space-y-3 mb-8">
                      {service.deliverables.map((deliverable, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm">
                          <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${colors.icon} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-foreground">{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
                      <Button asChild className="flex-1 rounded-full">
                        <Link href="/book">Book a Call</Link>
                      </Button>
                      <Button asChild variant="ghost" className="flex-1 rounded-full group/btn">
                        <Link href={`/services#${service.slug}`} className="flex items-center justify-center gap-2">
                          Learn more
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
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
