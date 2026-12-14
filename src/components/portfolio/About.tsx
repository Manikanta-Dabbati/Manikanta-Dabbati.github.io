import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Brain, Code2, Rocket, Sparkles } from "lucide-react";
import { stats } from "./data";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, v => Math.floor(v).toLocaleString());
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration: 1.6, ease: "easeOut" });
    return controls.stop;
  }, [inView, to, mv]);
  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
}

const highlights = [
  { Icon: Brain, title: "AI & ML", desc: "NLP, model integration, intelligent systems." },
  { Icon: Code2, title: "Full Stack", desc: "React, Flask, MongoDB, REST APIs." },
  { Icon: Rocket, title: "Automation", desc: "Scripts and tools that ship faster." },
  { Icon: Sparkles, title: "Problem Solving", desc: "DSA in Java & Python." },
];

export function About() {
  return (
    <section id="about" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">// About</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">Crafting code with <span className="text-gradient">intent</span>.</h2>
          <p className="mt-5 max-w-2xl text-muted-foreground text-base sm:text-lg leading-relaxed">
            I'm a final-year B.Tech CSE (AI & ML) student at Vignan Institute of Technology and Science.
            I write clean, reliable code in Java, Python and JavaScript — and I love turning hard
            problems into elegant, well-engineered products. Right now I'm going deep on MERN, DSA,
            and applied AI.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="glass hover-lift rounded-2xl p-5"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-cyan-400/30 text-white">
                <h.Icon size={18} />
              </div>
              <h3 className="mt-4 text-base font-semibold">{h.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{h.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="glass-strong rounded-2xl p-6 text-center"
            >
              <div className="text-4xl font-bold text-gradient">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
