import { motion, type Variants } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Section } from "../ui/Section";
import { useLanguage } from "../../context/LanguageContext";
import { useRef, useState } from "react";
import type { ProjectStatus } from "../../data";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const gradients = [
  "from-blue-500 to-purple-600",
  "from-cyan-500 to-blue-600",
  "from-indigo-500 to-blue-600",
];

export function Projects() {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState<number[]>([]);
  const frontCardButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const backButtons = useRef<Array<HTMLButtonElement | null>>([]);

  const statusLabels = {
    featured: t.projects.badgeFeatured,
    recent: t.projects.badgeRecent,
    production: t.projects.badgeProduction,
    project: t.projects.badgeProject,
  } as const;

  const statusPriority: Record<ProjectStatus, number> = {
    featured: 0,
    recent: 1,
    production: 2,
    project: 3,
  };

  const sortedProjects = [...t.projects.data].sort((a, b) => {
    return statusPriority[a.status] - statusPriority[b.status];
  });

  const toggleFlip = (index: number) => {
    const isFlipped = flipped.includes(index);
    setFlipped((current) =>
      isFlipped ? current.filter((i) => i !== index) : [...current, index]
    );
    requestAnimationFrame(() => {
      const target = isFlipped
        ? frontCardButtons.current[index]
        : backButtons.current[index];
      target?.focus();
    });
  };

  return (
    <Section id="projects">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 flex items-center gap-4 text-white">
          <span className="text-blue-500 font-mono text-2xl md:text-3xl">
            05.
          </span>
          {t.projects.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="h-100 perspective-1000"
            >
              <div
                className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
                  flipped.includes(index) ? "rotate-y-180" : ""
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transform: flipped.includes(index)
                    ? "rotateY(180deg)"
                    : "rotateY(0deg)",
                }}
              >
                {/* Front Face */}
                <div
                  className={`absolute inset-0 backface-hidden rounded-xl overflow-hidden border border-neutral-800 hover:border-blue-500/50 transition-colors ${
                    flipped.includes(index)
                      ? "pointer-events-none"
                      : "cursor-pointer"
                  }`}
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(0deg)",
                  }}
                  aria-hidden={flipped.includes(index)}
                  inert={flipped.includes(index)}
                >
                  <button
                    ref={(element) => {
                      frontCardButtons.current[index] = element;
                    }}
                    type="button"
                    aria-label={`${project.title}: ${t.projects.viewDetails}`}
                    aria-expanded={flipped.includes(index)}
                    aria-controls={`project-details-${index}`}
                    onClick={() => toggleFlip(index)}
                    className="absolute inset-0 h-full w-full text-left focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <div
                      className={`h-full bg-linear-to-br ${
                        gradients[index % gradients.length]
                      } p-8 flex flex-col justify-between relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />

                      <div className="relative z-10">
                        <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white mb-4">
                          {statusLabels[project.status]}
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-2">
                          {project.title}
                        </h3>
                      </div>

                      <div className="relative z-10 space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.slice(0, 3).map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="text-white/80 text-sm">
                          {t.projects.viewDetails} →
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Back Face */}
                <div
                  id={`project-details-${index}`}
                  className={`absolute inset-0 backface-hidden rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 ${
                    !flipped.includes(index) ? "pointer-events-none" : ""
                  }`}
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  aria-hidden={!flipped.includes(index)}
                  inert={!flipped.includes(index)}
                >
                  <div className="h-full min-h-0 p-6 flex flex-col">
                    <div
                      role="region"
                      aria-label={project.title}
                      tabIndex={0}
                      className="min-h-0 flex-1 overflow-y-auto pr-1 focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <div className="mb-2">
                        <h3 className="text-2xl font-bold text-white mb-3">
                          {project.title}
                        </h3>
                        <p className="text-neutral-400 leading-relaxed text-sm">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-lg text-xs font-medium text-blue-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="shrink-0 space-y-3 pt-4">
                      <div className="flex gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg transition-colors text-sm font-medium focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <Github size={16} aria-hidden="true" />
                          {t.projects.code}
                        </a>
                        {project.live !== "#" && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium focus-visible:ring-2 focus-visible:ring-blue-400"
                          >
                            <ExternalLink size={16} aria-hidden="true" />
                            {t.projects.live}
                          </a>
                        )}
                      </div>

                      <button
                        ref={(element) => {
                          backButtons.current[index] = element;
                        }}
                        type="button"
                        aria-label={t.projects.flipBack}
                        onClick={() => toggleFlip(index)}
                        className="w-full text-center text-neutral-500 hover:text-neutral-400 text-xs transition-colors py-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        {t.projects.flipBack} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
