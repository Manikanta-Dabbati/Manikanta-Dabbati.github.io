import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Download, Mail, ArrowRight, Github, Linkedin } from "lucide-react";
import { profile } from "./data";
import { Particles } from "./Particles";

const ROLES = [
  "Full Stack Developer",
  "AI Engineer",
  "Problem Solver",
  "MERN Builder",
];

function useTyping(words: string[], speed = 80, hold = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), hold);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") { setDeleting(false); setI(v => v + 1); }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, hold]);
  return text;
}

export function Hero() {
  const typed = useTyping(ROLES);
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-aurora">
      <div className="absolute inset-0 bg-grid" />
      <Particles />
      {/* Floating orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl animate-float" />
      <div className="pointer-events-none absolute bottom-0 -right-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-4 pt-28 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Available for opportunities · {profile.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-5xl sm:text-7xl md:text-8xl font-bold leading-[0.95] tracking-tight"
        >
          <span className="text-gradient">MANIKANTA</span>
          <br />
          <span className="text-white">DABBATI</span>
          <span className="ml-3 align-middle text-base font-medium text-muted-foreground">/ Mr. J3</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 text-lg sm:text-xl text-white/80 font-medium h-7"
        >
          <span className="text-muted-foreground">I'm a </span>
          <span className="text-gradient font-semibold caret">{typed}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-5 max-w-xl text-base sm:text-lg text-muted-foreground"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-black hover-lift glow-primary">
            View Projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">
            <Download size={16} /> Download Resume
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">
            <Mail size={16} /> Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-10 flex items-center gap-4"
        >
          {[
            { Icon: Github, href: profile.github, label: "GitHub" },
            { Icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
            { Icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-full glass text-white hover:scale-110 hover:bg-white/10 transition">
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground"
        >
          <div className="mx-auto h-8 w-5 rounded-full border border-white/20 p-1">
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="h-1.5 w-1 mx-auto rounded-full bg-white/60" />
          </div>
          <span className="mt-2 block">Scroll</span>
        </motion.div>
      </div>
    </section>
  );
}
