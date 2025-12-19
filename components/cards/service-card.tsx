"use client";

import Link from "next/link";
import { type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  deliverables: string[];
  bookHref: string;
  learnMoreHref: string;
  className?: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  deliverables,
  bookHref,
  learnMoreHref,
  className,
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Card className={cn("h-full flex flex-col", className)}>
        <CardHeader>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <ul className="space-y-2" aria-label={`${title} deliverables`}>
            {deliverables.map((deliverable, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {deliverable}
              </li>
            ))}
          </ul>
        </CardContent>
        {/* CTA buttons with proper touch targets (Requirements 15.2) */}
        <CardFooter className="flex flex-col gap-3 sm:flex-row pt-4">
          <Button asChild className="w-full sm:w-auto">
            <Link href={bookHref}>Book a Call</Link>
          </Button>
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <Link href={learnMoreHref}>Learn more</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
