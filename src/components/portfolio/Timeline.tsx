import { motion } from "framer-motion";
import { timeline } from "./data";

export function Timeline() {
  return (
    <section id="journey" className="relative py-28 px-4">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">// Journey</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">The <span className="text-gradient">timeline</span>.</h2>
        </motion.div>

        <div className="relative mt-14 pl-6 sm:pl-0">
          {/* spine */}
          <div className="absolute left-2 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-white/10 to-cyan-400/60 sm:-translate-x-1/2" />
          <ul className="space-y-10">
            {timeline.map((t, i) => {
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={t.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55 }}
                  className="relative sm:grid sm:grid-cols-2 sm:gap-10"
                >
                  {/* dot */}
                  <span className="absolute left-2 sm:left-1/2 top-2 -translate-x-1/2 grid h-4 w-4 place-items-center rounded-full bg-background">
                    <span className="h-3 w-3 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 shadow-[0_0_18px_4px] shadow-violet-500/40" />
                  </span>

                  <div className={`pl-8 sm:pl-0 ${left ? "sm:text-right sm:pr-10" : "sm:col-start-2 sm:pl-10"}`}>
                    <div className="text-xs font-mono text-muted-foreground">{t.year}</div>
                    <h3 className="mt-1 text-xl font-semibold">{t.title}</h3>
                    <div className="text-sm text-white/70">{t.place}</div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
