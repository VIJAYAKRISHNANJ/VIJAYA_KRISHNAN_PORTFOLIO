import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <p className="mb-5 text-[0.95rem] font-semibold uppercase tracking-[0.35em] text-violet-300/80">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl md:text-[3.3rem] leading-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-7 text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
