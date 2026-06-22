import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Gmail: Mail,
  Codolio: Code2,
};

function FloatingBadge({ tech, index }) {
  const angle = (index / 9) * Math.PI * 2;
  const x = Math.cos(angle) * 150;
  const y = Math.sin(angle) * 150;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium text-violet-100 shadow-neon backdrop-blur md:block"
      animate={{
        x: [x, x + 10, x],
        y: [y, y - 10, y],
      }}
      transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
    >
      {tech}
    </motion.div>
  );
}

export default function Hero({ profile, floatingTech }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-100">
            <span className="h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(196,181,253,0.9)]" />
            Code. Learn. Build. Repeat
          </div>

          <p className="mt-8 text-sm uppercase tracking-[0.4em] text-violet-200/75">
            {profile.intro}
          </p>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[0.95] text-white sm:text-4xl lg:text-5xl tracking-wide">
            {profile.name}
          </h1>

          <div className="mt-6 flex flex-wrap gap-3 text-base text-slate-200 sm:text-lg">
            {profile.titles.map((title) => (
              <span
                key={title}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur"
              >
                {title}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {profile.techLine.join(" • ")}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violetGlow to-orchidGlow px-6 py-3 text-sm font-semibold text-white shadow-neon transition hover:scale-[1.02]"
            >
              Download Resume
              <ArrowDownRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-violet-300/50 hover:bg-violet-400/10"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {profile.socialLinks.map(({ label, href }) => {
              const Icon = iconMap[label] ?? Sparkles;

              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 backdrop-blur transition hover:border-violet-300/50 hover:bg-violet-400/10 hover:text-white"
                >
                  <span className="rounded-full bg-white/10 p-2 text-violet-200 transition group-hover:bg-violet-300/20">
                    <Icon size={16} />
                  </span>
                  {label}
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="relative mx-auto flex w-full max-w-[540px] items-center justify-center"
        >
          <div className="absolute h-[420px] w-[420px] rounded-full bg-violetGlow/25 blur-3xl" />
          <div className="absolute h-[500px] w-[500px] rounded-full border border-violet-400/10" />
          <div className="orbit-ring absolute h-[420px] w-[420px] rounded-full border border-dashed border-violet-300/20" />

          {floatingTech.map((tech, index) => (
            <FloatingBadge key={tech} tech={tech} index={index} />
          ))}

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-[2rem] border border-white/10 bg-white/8 p-4 shadow-panel backdrop-blur-2xl"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-400/15 via-transparent to-fuchsia-500/10" />
            <div className="absolute inset-3 rounded-[1.6rem] border border-white/10" />
            <div className="relative flex h-[250px] w-[250px] items-center justify-center overflow-hidden rounded-full border border-violet-300/30 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_rgba(69,24,107,0.35),_rgba(11,0,26,0.95))] shadow-[0_0_60px_rgba(139,92,246,0.35)] sm:h-[300px] sm:w-[300px] md:h-[350px] md:w-[350px] lg:h-[380px] lg:w-[380px]">
              <div className="absolute inset-4 rounded-full border border-white/15" />
              <div className="absolute inset-0 bg-[conic-gradient(from_180deg,_rgba(168,85,247,0.2),_transparent,_rgba(139,92,246,0.35),_transparent)] animate-spin-slow" />
              <img
                src="/IMAGE-VIJAY.jpg"
                alt="Vijaya Krishnan J profile"
                className="relative z-10 h-[88%] w-[88%] rounded-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
