import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, Phone, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";

const details = [
  {
    label: "Gmail",
    value: "vijayakrishnan2727@gmail.com",
    href: "mailto:vijayakrishnan2727@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 6369161874",
    href: "tel:+916369161874",
    icon: Phone,
  },
  {
    label: "GitHub",
    value: "github.com/VIJAYAKRISHNANJ",
    href: "https://github.com/VIJAYAKRISHNANJ",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/vijaya-krishnan-j-124a842a0",
    href: "https://www.linkedin.com/in/vijaya-krishnan-j-124a842a0",
    icon: Linkedin,
  },
  {
    label: "Codolio",
    value: "codolio.com/profile/VIJAYAKRISHNANJ",
    href: "https://codolio.com/profile/VIJAYAKRISHNANJ",
    icon: Code2,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      nextErrors.email = "Enter a valid email.";
    if (form.message.trim().length < 10)
      nextErrors.message = "Message should be at least 10 characters.";
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const mailto = `mailto:vijayakrishnan2727@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
        form.name,
      )}&body=${encodeURIComponent(`${form.message}\n\nFrom: ${form.email}`)}`;
      window.location.href = mailto;
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section id="contact" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="CONTACT ME"
          title="Let's Build Something Great Together"
          description="Open to software development opportunities, innovative projects, and technology-focused collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-[2rem] border border-white/10 bg-panel p-6 shadow-panel backdrop-blur-xl"
          >
            <h3 className="font-display text-2xl font-semibold text-white">
              Get in Touch
            </h3>
            <div className="mt-6 space-y-3">
              {details.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-slate-300 transition hover:border-violet-300/40 hover:bg-violet-400/10 hover:text-white"
                >
                  <span className="rounded-2xl bg-white/10 p-3 text-violet-100">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-violet-200/75">
                      {label}
                    </p>
                    <p className="mt-1 text-sm sm:text-base">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-violetGlow/10 to-transparent p-6 shadow-panel backdrop-blur-xl"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Name
                </label>
                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-violet-300/50"
                  placeholder="Your name"
                />
                {errors.name ? (
                  <p className="mt-2 text-sm text-rose-300">{errors.name}</p>
                ) : null}
              </div>
              <div className="sm:col-span-1">
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Email
                </label>
                <input
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-violet-300/50"
                  placeholder="you@example.com"
                />
                {errors.email ? (
                  <p className="mt-2 text-sm text-rose-300">{errors.email}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                value={form.message}
                onChange={(event) =>
                  setForm({ ...form, message: event.target.value })
                }
                rows="6"
                className="w-full rounded-[1.5rem] border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-violet-300/50"
                placeholder="Tell me about your project, role, or idea..."
              />
              {errors.message ? (
                <p className="mt-2 text-sm text-rose-300">{errors.message}</p>
              ) : null}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violetGlow to-orchidGlow px-6 py-3 text-sm font-semibold text-white shadow-neon"
              >
                Send Message
                <Send size={16} />
              </button>
              {submitted ? (
                <p className="text-sm text-emerald-300">
                  Opening your mail app with the message draft.
                </p>
              ) : null}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
