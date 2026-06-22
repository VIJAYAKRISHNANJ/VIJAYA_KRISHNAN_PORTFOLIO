import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Experience({ experiences }) {
  return (
    <section id="experience" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="EXPERIENCE"
          title="Hands-On Experience in Software Development"
          description="Internships and practical experience across Java, Spring Boot, React, REST APIs, databases, and modern development workflows."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-violetGlow via-violet-300/30 to-transparent sm:left-1/2" />
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.company}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08 }}
                className={`relative pl-14 sm:w-1/2 sm:pl-0 ${
                  index % 2 === 0 ? "sm:pr-10" : "sm:ml-auto sm:pl-10"
                }`}
              >
                <div className="absolute left-[7px] top-8 flex h-8 w-8 items-center justify-center rounded-full border border-violet-300/40 bg-violetGlow/20 text-violet-100 shadow-neon sm:left-auto sm:right-[-16px] sm:top-10 sm:translate-x-1/2">
                  <BriefcaseBusiness size={16} />
                </div>
                {index % 2 === 1 ? (
                  <div className="absolute hidden sm:block sm:left-[-16px] sm:right-auto sm:-translate-x-1/2" />
                ) : null}
                <div className="rounded-[2rem] border border-white/10 bg-panel p-8 shadow-panel backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-violet-200/75">
                    {experience.duration}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                    {experience.company}
                  </h3>
                  <p className="mt-2 text-lg text-violet-100">{experience.role}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {experience.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
