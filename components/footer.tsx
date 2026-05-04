"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";

function AnimatedLink({
  href,
  children,
  className = "",
}: Readonly<{
  href: string;
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <a href={href} className={`relative group inline-block ${className}`}>
      {children}
      <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-primary transition-all duration-300 ease-out group-hover:w-full" />
    </a>
  );
}

export function Footer() {
  const { t } = useLanguage();

  useEffect(() => {
    console.log(
      `
%c╭─────────────────────────────────────────╮
│                                         │
│   Hey there, curious developer!         │
│                                         │
│   Thanks for checking out my portfolio. │
│   Built with Next.js + Tailwind CSS     │
│   + Framer Motion                       │
│                                         │
│   Let's build something together.       │
│   Email: samaracaldass@hotmail.com      │
│                                         │
╰─────────────────────────────────────────╯
`,
      "color: #2dd4bf; font-family: monospace;",
    );
  }, []);

  return (
    <footer className="py-8 px-6 md:px-12 lg:px-24 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm text-muted-foreground font-mono"
        >
          © {new Date().getFullYear()} Samara Caldas
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-6"
        >
          <AnimatedLink
            href="https://github.com/samaracaldas"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </AnimatedLink>
          <AnimatedLink
            href="https://www.linkedin.com/in/samara-caldas-1ab88120a/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            LinkedIn
          </AnimatedLink>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm text-muted-foreground"
        >
          {t.footer.crafted}{" "}
          <span className="text-primary">{t.footer.curiosity}</span>{" "}
          {t.footer.and}
        </motion.p>
      </div>
    </footer>
  );
}
