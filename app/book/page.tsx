"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Calendar, Clock, Shield, CheckCircle2, Sparkles } from "lucide-react";
import { BookingTabs } from "@/components/forms/booking-tabs";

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

const benefits = [
  {
    icon: Phone,
    title: "Free Consultation",
    description: "No obligation, no pressure. Just a friendly chat about your needs.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "We'll get back to you within 24 hours of your booking.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Choose a time that works best for your schedule.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "No Commitment",
    description: "Learn about our services with zero strings attached.",
    color: "from-emerald-500 to-teal-500",
  },
];

const callAgenda = [
  "Learn about your project goals and timeline",
  "Discuss which services best fit your needs",
  "Explain our process and quality guarantees",
  "Answer any questions you have",
  "Provide a rough estimate if applicable",
];

export default function BookPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <Image
          src="/secondary-hero.jpg"
          alt=""
          fill
          priority
          className="object-cover z-0"
          sizes="100vw"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900/95" />
        
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 z-10 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/30 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-violet-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        </div>
        
        <div className="container-custom relative z-20">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white/90 mb-8"
            >
              <Sparkles className="w-4 h-4" />
              Free 30-minute consultation
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white"
            >
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-blue-400 via-primary to-violet-400 bg-clip-text text-transparent">
                Talk
              </span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto"
            >
              Book a free consultation to discuss your project. We&apos;ll help you understand how TrustHive can deliver the creative work you need.
            </motion.p>
          </motion.div>
        </div>
        
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
      </section>

      {/* Booking Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 p-6 md:p-8 lg:p-10">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-2">Schedule Your Call</h2>
                  <p className="text-muted-foreground">Choose your preferred way to connect with us.</p>
                </div>
                <BookingTabs />
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-8">What to Expect</h2>
              
              <div className="space-y-4 mb-10">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{benefit.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-violet-500/10 rounded-2xl p-6 border border-primary/10">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  During our call, we&apos;ll:
                </h3>
                <ul className="space-y-3">
                  {callAgenda.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>100% free consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>No obligation to proceed</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
