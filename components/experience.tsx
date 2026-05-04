"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";

const experienceBase = [
  { company: "BNP Soluções em TI" },
  { company: "Portefrio Alimentos" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const experiences = experienceBase.map((base, i) => ({
    ...base,
    ...t.experience.items[i],
  }));

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-card/50"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground font-mono text-sm mb-2">
            {t.experience.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
            {t.experience.title}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div key={exp.company} variants={itemVariants} className="group">
              <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-4 mb-3">
                <span className="text-sm font-mono text-muted-foreground shrink-0 md:w-32">
                  {exp.period}
                </span>
                <div>
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                </div>
              </div>

              <div className="md:ml-36">
                <ul className="space-y-2">
                  {exp.description.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.1 + i * 0.05 + 0.3,
                      }}
                      className="text-secondary-foreground leading-relaxed flex gap-3"
                    >
                      <span className="text-primary shrink-0">→</span>
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {index < experiences.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                  className="hidden md:block ml-14 mt-8 h-px bg-border origin-left"
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
