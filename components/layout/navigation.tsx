"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setMobileMenuOpen(false);
    }
  };

  // Check if we're on the home page for transparent header
  const isHomePage = pathname === "/";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || !isHomePage
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm"
          : "bg-transparent"
      )}
      onKeyDown={handleKeyDown}
    >
      <nav
        className="container-custom flex h-20 items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="TrustHive - Home"
        >
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110",
            scrolled || !isHomePage
              ? "bg-gradient-to-br from-primary to-blue-600"
              : "bg-white/20 backdrop-blur-sm"
          )}>
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className={cn(
            "text-xl font-bold transition-colors",
            scrolled || !isHomePage ? "text-foreground" : "text-white"
          )}>
            TrustHive
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.filter(link => link.href !== "/book").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-full",
                scrolled || !isHomePage
                  ? isActiveLink(link.href)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                  : isActiveLink(link.href)
                    ? "text-white"
                    : "text-white/70 hover:text-white"
              )}
              aria-current={isActiveLink(link.href) ? "page" : undefined}
            >
              {link.label}
              {isActiveLink(link.href) && (
                <motion.div
                  layoutId="navbar-indicator"
                  className={cn(
                    "absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full",
                    scrolled || !isHomePage ? "bg-primary" : "bg-white"
                  )}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <Button 
            asChild 
            className={cn(
              "rounded-full px-6 h-11 font-semibold transition-all duration-300 hover:scale-105",
              scrolled || !isHomePage
                ? "bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-lg shadow-primary/20"
                : "bg-white text-primary hover:bg-white/90"
            )}
          >
            <Link href="/book" className="flex items-center gap-2">
              Book a Free Call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={cn(
            "inline-flex items-center justify-center rounded-xl min-h-[44px] min-w-[44px] p-2 transition-colors lg:hidden",
            scrolled || !isHomePage
              ? "text-foreground hover:bg-slate-100"
              : "text-white hover:bg-white/10"
          )}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl lg:hidden"
          >
            <div className="container-custom py-6">
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 min-h-[44px] text-base font-medium transition-colors",
                      isActiveLink(link.href)
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-slate-100"
                    )}
                    aria-current={isActiveLink(link.href) ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                    {isActiveLink(link.href) && (
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    )}
                  </Link>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-200">
                <Button 
                  asChild 
                  className="w-full rounded-full h-12 font-semibold bg-gradient-to-r from-primary to-blue-600"
                >
                  <Link 
                    href="/book" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2"
                  >
                    Book a Free Call
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
