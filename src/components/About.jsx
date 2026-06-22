import { motion } from "framer-motion";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Code,
  Cpu,
  Heart,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

function StoryCard({ text, index }) {
  const icons = [BookOpen, Code, Heart];
  const Icon = icons[index];

  return (
    <motion.div
      variants={itemVariants}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-6"
    >
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-violetGlow via-fuchsia-500 to-cyan-400" />
      <div className="flex items-start gap-4">
        <div className="rounded-full bg-violet-500/20 p-3">
          <Icon className="text-violet-300" size={24} />
        </div>
        <p className="text-slate-200 leading-relaxed">{text}</p>
      </div>
    </motion.div>
  );
}

function FunFactCard({ icon, text, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="group cursor-pointer"
    >
      <div className="relative h-full rounded-2xl border border-white/10 bg-panel p-6 shadow-panel backdrop-blur-xl transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/10">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violetGlow/15 via-transparent to-fuchsia-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative">
          <div className="text-4xl mb-3">{icon}</div>
          <p className="text-sm font-medium text-slate-200">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function About({ about }) {
  return (
    <section id="about" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="ABOUT"
          title="My Journey as a Software Developer"
          description="Passionate about building scalable applications, solving real-world problems, and continuously learning modern technologies."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Story Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Story Cards */}
            <div className="rounded-[2rem] border border-white/10 bg-panel p-8 shadow-panel backdrop-blur-xl">
              <div className="flex items-center gap-3 text-violet-200 mb-6">
                <Sparkles size={20} />
                <p className="text-sm uppercase tracking-[0.3em]">My Journey</p>
              </div>
              <div className="space-y-4">
                {about.story.map((text, index) => (
                  <StoryCard key={index} text={text} index={index} />
                ))}
              </div>
            </div>

            {/* Strengths Grid */}
            <motion.div
              variants={itemVariants}
              className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/5 p-8 shadow-panel backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 text-violet-200 mb-6">
                <Cpu size={20} />
                <p className="text-sm uppercase tracking-[0.3em]">
                  What I Bring
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "☕ Java Development",
                  "🚀 Spring Boot Backend Development",
                  "⚛️ React Frontend Development",
                  "🌐 REST API Development",
                  "🗄️ Database Management (MySQL & PostgreSQL)",
                  "🧩 Problem Solving & DSA",
                  "🔄 Git & GitHub Version Control",
                  "🤝 Team Collaboration",
                  "📚 Continuous Learning Mindset",
                  "🏗️ Full Stack Application Development",
                  "⚡ Performance Optimization",
                  "🎨 Responsive UI/UX Design",
                  "🔐 Spring Security & JWT",
                  "📦 MongoDB Database Integration",
                ].map((point, i) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 transition-all hover:border-violet-400/30 hover:bg-violet-500/10"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform">
                      {point.split(" ")[0]}
                    </span>
                    <span className="text-sm text-slate-300">
                      {point.split(" ").slice(1).join(" ")}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Education + Fun Facts */}
          <div className="space-y-6">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-violetGlow/20 to-transparent p-8 shadow-panel backdrop-blur-xl"
            >
              <div className="inline-flex rounded-2xl border border-white/10 bg-white/10 p-3 text-violet-100 mb-6">
                <GraduationCap size={24} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-6">
                Education
              </h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-lg font-semibold text-white">
                    {about.education.degree}
                  </p>
                  <p className="text-slate-300">{about.education.college}</p>
                </div>
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <p className="text-violet-200 font-medium">
                    {about.education.cgpa}
                  </p>
                  <p className="text-slate-400">{about.education.year}</p>
                </div>
              </div>
            </motion.div>

            {/* Fun Facts */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-[2rem] border border-white/10 bg-panel p-8 shadow-panel backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 text-violet-200 mb-6">
                <Sparkles size={20} />
                <p className="text-sm uppercase tracking-[0.3em]">Fun Facts</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {about.funFacts.map((fact, i) => (
                  <FunFactCard
                    key={i}
                    icon={fact.icon}
                    text={fact.text}
                    delay={i * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
