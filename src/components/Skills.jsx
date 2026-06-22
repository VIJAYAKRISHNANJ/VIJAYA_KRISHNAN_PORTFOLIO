import { motion } from "framer-motion";
import { Braces, Database, Hammer, Server, Cpu, Zap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const iconMap = {
  Frontend: Braces,
  Backend: Server,
  Java: Cpu,
  Tools: Hammer,
  Databases: Database,
  Others: Zap,
};

export default function Skills({ skillGroups }) {
  return (
    <section id="skills" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="SKILLS"
          title="Technologies I Use to Build Modern Applications"
          description="A combination of frontend, backend, database, and development tools that power my projects."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.title] ?? Braces;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08 }}
                className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-panel p-6 shadow-panel backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:shadow-neon"
              >
                <div className="inline-flex rounded-2xl border border-white/10 bg-white/10 p-3 text-violet-100">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-grow flex-wrap gap-2 content-start">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
