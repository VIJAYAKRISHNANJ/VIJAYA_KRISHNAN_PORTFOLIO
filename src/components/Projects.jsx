import { useState } from "react";
import { motion } from "framer-motion";
import { Github } from "lucide-react";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project, index }) {
  const [transform, setTransform] = useState("");

  const handleMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
    setTransform(
      `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay: index * 0.06 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTransform("")}
      style={{ transform }}
      className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-panel p-5 shadow-panel backdrop-blur-xl transition duration-300 hover:border-violet-300/30"
    >
      <div
        className={`relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br ${project.accent} p-5`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.24),_transparent_40%)]" />
        <div className="relative rounded-[1.3rem] border border-white/10 bg-[#120423]/70 p-4 backdrop-blur">
          <div className="mb-4 flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-3">
              <div className="h-24 rounded-2xl bg-white/8" />
              <div className="h-8 w-2/3 rounded-full bg-white/10" />
            </div>
            <div className="space-y-3">
              <div className="h-14 rounded-2xl bg-violet-300/15" />
              <div className="h-14 rounded-2xl bg-white/8" />
              <div className="h-14 rounded-2xl bg-white/8" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-grow flex-col">
        <div className="flex-grow">
          <h3 className="font-display text-2xl font-semibold text-white">
            {project.name}
          </h3>
          <p className="mt-3 text-base leading-7 text-slate-300">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-violet-300/20 bg-violet-400/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-violet-100"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violetGlow to-orchidGlow px-4 py-2.5 text-sm font-medium text-white shadow-neon transition hover:scale-105"
          >
            <Github size={16} />
            View on GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ projects }) {
  return (
    <section id="projects" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="PROJECTS"
          title="Projects That Showcase My Technical Expertise"
          description="A collection of full-stack, backend, frontend, and modern web applications built using industry-standard technologies."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
