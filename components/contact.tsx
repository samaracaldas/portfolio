"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/samaracaldas",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/samara-caldas-1ab88120a/",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:samaracaldass@hotmail.com",
    icon: Mail,
  },
];

export function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-card/50"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground font-mono text-sm mb-2">
            {t.contact.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            {t.contact.title}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-secondary-foreground leading-relaxed mb-8 max-w-xl"
        >
          {t.contact.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-6"
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.name !== "Email" ? "_blank" : undefined}
              rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <link.icon className="w-5 h-5" />
              <span className="font-mono text-sm group-hover:text-primary transition-colors">
                {link.name}
              </span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
