"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  company: string;
  className?: string;
}

export function TestimonialCard({
  quote,
  name,
  role,
  company,
  className,
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Card className={cn("h-full", className)}>
        <CardContent className="pt-6">
          <Quote className="h-8 w-8 text-primary/30 mb-4" aria-hidden="true" />
          <blockquote className="text-foreground leading-relaxed">
            &ldquo;{quote}&rdquo;
          </blockquote>
          <div className="mt-6 border-t pt-4">
            <p className="font-semibold text-foreground">{name}</p>
            <p className="text-sm text-muted-foreground">
              {role}, {company}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
