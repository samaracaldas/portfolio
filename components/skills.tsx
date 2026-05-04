"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";

const skillsBase = [
  { skills: ["Angular", "TypeScript", "React", "Tailwind CSS", "HTML/CSS"] },
  { skills: ["Node.js", "Express", "NestJS", "REST APIs"] },
  { skills: ["MongoDB", "Mongoose", "Firebase"] },
  { skills: ["Git", "Azure", "CI/CD", "Claude"] },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const categoryVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const skillCategories = skillsBase.map((base, i) => ({
    ...base,
    name: t.skills.categories[i],
  }));

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground font-mono text-sm mb-2">
            {t.skills.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
            {t.skills.title}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div key={category.name} variants={categoryVariants}>
              <h3 className="text-sm font-mono text-primary mb-4 uppercase tracking-wider">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.2,
                      ease: "easeOut",
                    }}
                    whileHover={{
                      scale: 1.05,
                      borderColor: "rgba(45, 212, 191, 0.5)",
                    }}
                    className="px-3 py-1.5 text-sm text-secondary-foreground bg-secondary rounded border border-border transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
