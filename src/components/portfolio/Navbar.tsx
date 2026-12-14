import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#certs", label: "Certs" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = links.map(l => l.href.slice(1));
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 120 && r.bottom >= 120) { setActive(id); break; }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}
    >
      <nav className={`mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 ${scrolled ? "" : ""}`}>
        <div className={`flex w-full items-center justify-between gap-6 rounded-full px-4 sm:px-6 py-2.5 transition-all ${scrolled ? "glass-strong" : "glass"}`}>
          <a href="#home" className="flex items-center gap-2 font-display font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-primary-foreground text-sm shadow-lg shadow-violet-500/30">J3</span>
            <span className="hidden sm:inline text-sm tracking-wide">Manikanta</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative px-3 py-1.5 text-sm transition-colors ${active === l.href.slice(1) ? "text-white" : "text-muted-foreground hover:text-white"}`}
                >
                  {l.label}
                  {active === l.href.slice(1) && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="hidden md:inline-flex items-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-1.5 text-xs font-semibold text-black hover:opacity-90 transition">
            Let's talk
          </a>

          <button className="md:hidden text-white" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden mx-4 mt-2 glass-strong rounded-2xl p-4"
          >
            <ul className="flex flex-col gap-1">
              {links.map(l => (
                <li key={l.href}>
                  <a onClick={() => setOpen(false)} href={l.href} className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
