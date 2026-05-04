"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const projectsBase = [
  {
    name: "FinanceFlow",
    stack: ["Next.js", "Node.js", "TypeScript", "MongoDB"],
    github: "https://github.com/samaracaldas/financeflow",
    live: "https://financesflow.vercel.app/",
  },
  {
    name: "Ice Land",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/samaracaldas/ice-land",
    live: "https://ice-land.vercel.app/",
  },
  {
    name: "The Dive",
    stack: ["Angular", "TypeScript", "SCSS"],
    github: "https://github.com/samaracaldas/divers-angular",
    live: "https://divers-angular.vercel.app/",
  },
  {
    name: "The Bake",
    stack: ["Angular", "TypeScript", "SCSS"],
    github: "https://github.com/samaracaldas/the-bake-angular",
    live: "https://the-bake-angular.vercel.app/",
  },
];

type Project = (typeof projectsBase)[0] & { description: string };

function ProjectCard({
  project,
  index,
}: Readonly<{ project: Project; index: number }>) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    setRotateX((mouseY / (rect.height / 2)) * -5);
    setRotateY((mouseX / (rect.width / 2)) * 5);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="group p-6 rounded-lg bg-card border border-border transition-all duration-200 ease-out hover:border-primary/50 hover:shadow-[0_0_30px_rgba(45,212,191,0.1)]"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
          {project.name}
        </h3>
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label={`View ${project.name} on GitHub`}
          >
            <Github className="w-5 h-5" />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label={`View ${project.name} live`}
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>

      <p className="text-secondary-foreground leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech, techIndex) => (
          <motion.span
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: index * 0.1 + techIndex * 0.05,
            }}
            className="px-2 py-1 text-xs font-mono text-muted-foreground bg-muted rounded"
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const projects: Project[] = projectsBase.map((base, i) => ({
    ...base,
    description: t.projects.items[i].description,
  }));

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground font-mono text-sm mb-2">
            {t.projects.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
            {t.projects.title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
