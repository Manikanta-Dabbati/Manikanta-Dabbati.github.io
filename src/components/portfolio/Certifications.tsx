import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "./data";

export function Certifications() {
  return (
    <section id="certs" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">// Certifications</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">Always <span className="text-gradient">learning</span>.</h2>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="glass hover-lift group relative rounded-2xl p-5"
            >
              <div className="flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-cyan-400/30 text-white">
                  <Award size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
                  <span className="mt-3 inline-block rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-mono">{c.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
