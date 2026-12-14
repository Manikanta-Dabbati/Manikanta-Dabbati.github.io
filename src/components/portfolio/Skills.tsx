import { motion } from "framer-motion";
import { skills } from "./data";

export function Skills() {
  return (
    <section id="skills" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">// Skills</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">My <span className="text-gradient">toolkit</span>.</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">A focused stack I use to ship reliable software end-to-end.</p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="glass hover-lift group rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold">{s.name}</h3>
                  <p className="text-xs text-muted-foreground">{s.category}</p>
                </div>
                <span className="text-sm font-mono text-white/80">{s.level}%</span>
              </div>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.05, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
