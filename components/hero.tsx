"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Cloud } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

function useTypewriter(text: string, speed: number = 50, initialDelay: number = 0) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const delay = isFirstRender.current ? initialDelay : 200;
    isFirstRender.current = false;
    setDisplayText("");
    setIsComplete(false);

    const timeout = setTimeout(() => {
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, speed, initialDelay]);

  return { displayText, isComplete };
}

export function Hero() {
  const { t } = useLanguage();
  const { displayText, isComplete } = useTypewriter(t.hero.tagline, 40, 800);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center relative px-6 md:px-12 lg:px-24">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground font-mono text-sm mb-4">
            {t.hero.greeting}
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6"
        >
          {"Samara Caldas"}<span className="text-primary animate-blink">_</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 min-h-8 md:min-h-10"
        >
          <p className="text-xl md:text-2xl text-muted-foreground font-serif italic">
            {displayText}
            <span className={`text-primary ${isComplete ? "animate-blink" : ""}`}>
              |
            </span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-secondary-foreground leading-relaxed max-w-2xl mb-8"
        >
          {t.hero.description}
        </motion.p>

        {/* Azure Certification Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <motion.div
            initial={{ boxShadow: "0 0 0 rgba(0, 120, 212, 0)" }}
            animate={{
              boxShadow: [
                "0 0 0 rgba(0, 120, 212, 0)",
                "0 0 20px rgba(0, 120, 212, 0.4)",
                "0 0 8px rgba(0, 120, 212, 0.2)",
              ],
            }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#0078D4]/40 bg-[#0078D4]/5 w-full sm:w-fit"
          >
            <Cloud className="w-4 h-4 shrink-0 text-[#0078D4]" strokeWidth={2} />
            <div className="flex items-center gap-2 flex-1 sm:flex-none">
              <span className="text-xs sm:text-sm font-medium text-foreground">
                Microsoft Certified: Azure Fundamentals
              </span>
              <span className="text-xs font-mono text-[#0078D4]/70 ml-auto sm:ml-0">AZ-900</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
            className="group inline-flex items-center gap-2 text-primary hover:text-foreground transition-colors duration-300 animated-underline"
          >
            <span className="font-mono text-sm">{t.hero.seeWork}</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
          <span className="text-muted-foreground/30">•</span>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 animated-underline"
          >
            {t.hero.getInTouch}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-muted-foreground/30 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
