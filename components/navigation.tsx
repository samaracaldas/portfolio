"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

function smoothScrollTo(href: string) {
  const target = document.querySelector(href);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function AnimatedLink({
  href,
  children,
  onClick,
  className = "",
}: Readonly<{
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}>) {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (href.startsWith("#")) {
      e.preventDefault();
      smoothScrollTo(href);
    }
    onClick?.();
  }

  return (
    <a href={href} onClick={handleClick} className={`relative group ${className}`}>
      {children}
      <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-primary transition-all duration-300 ease-out group-hover:w-full" />
    </a>
  );
}

function LangToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="relative flex items-center gap-1 font-mono text-xs px-2.5 py-1.5 rounded-md border border-border hover:border-primary/50 transition-colors duration-300"
      aria-label="Toggle language"
    >
      <motion.span
        animate={{ color: lang === "en" ? "var(--primary)" : "var(--muted-foreground)" }}
        transition={{ duration: 0.2 }}
        className="text-xs"
      >
        EN
      </motion.span>
      <span className="text-muted-foreground/40">·</span>
      <motion.span
        animate={{ color: lang === "pt" ? "var(--primary)" : "var(--muted-foreground)" }}
        transition={{ duration: 0.2 }}
        className="text-xs"
      >
        PT
      </motion.span>
    </button>
  );
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.experience, href: "#experience" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border"
            : ""
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 py-4 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); smoothScrollTo("#hero"); }}
            className="font-semibold text-lg hover:text-primary transition-colors outline-none"
          >
            SC<span className="text-primary">.</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <AnimatedLink
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors font-mono"
                >
                  {link.name}
                </AnimatedLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LangToggle />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background pt-20 px-6 md:hidden"
          >
            <ul className="flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.1 }}
                >
                  <AnimatedLink
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-semibold hover:text-primary transition-colors"
                  >
                    {link.name}
                  </AnimatedLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
