"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/constants";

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

const serviceColors = [
  { gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-500/10", border: "hover:border-blue-500/30" },
  { gradient: "from-violet-500 to-purple-500", bg: "bg-violet-500/10", border: "hover:border-violet-500/30" },
  { gradient: "from-amber-500 to-orange-500", bg: "bg-amber-500/10", border: "hover:border-amber-500/30" },
];

const processSteps = [
  { step: "01", title: "Discovery Call", description: "We learn about your project goals and requirements" },
  { step: "02", title: "Match & Plan", description: "We match you with the perfect verified freelancer" },
  { step: "03", title: "Create & Review", description: "Work is created with quality checkpoints" },
  { step: "04", title: "Deliver & Support", description: "Final delivery with revisions included" },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-violet-50/30" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        
        <div className="container-custom relative">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.span 
              variants={fadeInUp}
              className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
            >
              What We Offer
            </motion.span>
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              Creative Services{" "}
              <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                You Can Trust
              </span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"
            >
              Professional creative services delivered by verified freelancers. Every project is quality-controlled and managed from start to finish.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28">
        <div className="container-custom">
          <div className="space-y-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              const colors = serviceColors[index % serviceColors.length];
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={service.slug}
                  id={service.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="scroll-mt-32"
                >
                  <div className={`bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/30 overflow-hidden ${colors.border} transition-all duration-300 hover:shadow-2xl`}>
                    <div className={`grid lg:grid-cols-2 ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
                      {/* Image/Icon Side */}
                      <div className={`${colors.bg} p-12 lg:p-16 flex items-center justify-center ${!isEven ? 'lg:col-start-2' : ''}`}>
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className={`w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center shadow-2xl`}
                        >
                          <Icon className="w-16 h-16 md:w-20 md:h-20 text-white" />
                        </motion.div>
                      </div>
                      
                      {/* Content Side */}
                      <div className="p-8 lg:p-12 flex flex-col justify-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h2>
                        <p className="text-muted-foreground text-lg mb-8">{service.description}</p>
                        
                        <div className="mb-8">
                          <h3 className="font-semibold text-lg mb-4">What you get:</h3>
                          <ul className="space-y-3">
                            {service.deliverables.map((deliverable, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${colors.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                  <Check className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-foreground">{deliverable}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="flex flex-wrap gap-4">
                          <Button 
                            asChild 
                            className={`rounded-full px-8 h-12 font-semibold bg-gradient-to-r ${colors.gradient} hover:opacity-90`}
                          >
                            <Link href="/book" className="flex items-center gap-2">
                              Book a Call
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </Button>
                          <Button 
                            asChild 
                            variant="outline"
                            className="rounded-full px-8 h-12 font-semibold"
                          >
                            <Link href="/book?tab=meeting">
                              Book a Meeting
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        
        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-semibold mb-6">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our Simple Process
            </h2>
            <p className="text-white/70 leading-relaxed">
              From initial consultation to final delivery, we make working with freelancers effortless.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 h-full">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-white/60">{step.description}</p>
                </div>
                
                {/* Connector line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-white/20 to-white/5" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-violet-50/30" />
        
        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-16 shadow-2xl shadow-slate-200/50 border border-slate-100 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center mx-auto mb-8">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              Book a free consultation and let&apos;s discuss how we can help bring your creative vision to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                asChild 
                size="lg"
                className="min-w-[200px] h-14 rounded-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 font-semibold shadow-lg shadow-primary/20"
              >
                <Link href="/book" className="flex items-center gap-2">
                  Book a Free Call
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg"
                variant="outline"
                className="min-w-[200px] h-14 rounded-full font-semibold"
              >
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
