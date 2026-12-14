import { motion } from "framer-motion";
import { Github, ExternalLink, Sparkles } from "lucide-react";
import { projects } from "./data";

export function Projects() {
  return (
    <section id="projects" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">// Projects</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">Selected <span className="text-gradient">work</span>.</h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl glass hover-lift"
            >
              {/* Visual */}
              <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${p.accent}`}>
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute inset-0 grid place-items-center">
                  <motion.div
                    whileHover={{ rotate: 6, scale: 1.05 }}
                    className="glass-strong rounded-2xl px-5 py-3 flex items-center gap-2 font-display text-xl font-bold text-white"
                  >
                    <Sparkles size={16} className="text-cyan-300" />
                    {p.title}
                  </motion.div>
                </div>
              </div>

              <div className="p-6">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{p.subtitle}</div>
                <h3 className="mt-1 text-2xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map(t => (
                    <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/80">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-2">
                  <a href={p.github} target="_blank" rel="noreferrer"
                     className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition">
                    <Github size={14} /> GitHub
                  </a>
                  {p.demo && p.demo !== "#" && (
                    <a href={p.demo} target="_blank" rel="noreferrer"
                       className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-2 text-xs font-semibold text-black hover:opacity-90 transition">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
