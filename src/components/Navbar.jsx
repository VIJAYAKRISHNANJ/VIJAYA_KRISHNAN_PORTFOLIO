import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar({ navItems, activeSection, mobileOpen, setMobileOpen }) {
  const handleNavClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/30 px-5 py-3 shadow-panel backdrop-blur-xl">
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-white"
        >
          VKJ
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item;

            return (
              <button
                key={item}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                  isActive ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-violetGlow/20 ring-1 ring-violet-400/40"
                  />
                ) : null}
                {item}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((current) => !current)}
          className="rounded-full border border-white/10 p-2 text-slate-200 md:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/10 bg-panel p-4 shadow-panel backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`rounded-2xl px-4 py-3 text-left text-sm font-medium capitalize ${
                    activeSection === item
                      ? "bg-violetGlow/20 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
