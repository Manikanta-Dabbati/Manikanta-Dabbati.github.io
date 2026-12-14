import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, MapPin, Send, Github, Linkedin, Check } from "lucide-react";
import { profile } from "./data";

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    // Mailto fallback (no backend required)
    setTimeout(() => {
      const body = encodeURIComponent(`Hi Manikanta,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=Portfolio%20contact%20from%20${encodeURIComponent(form.name)}&body=${body}`;
      setState("sent");
      setTimeout(() => setState("idle"), 3000);
    }, 900);
  };

  return (
    <section id="contact" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">// Contact</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">Let's build <span className="text-gradient">something</span>.</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Open to internships, freelance and collaboration. I usually reply within a day.</p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Info */}
          <div className="lg:col-span-2 space-y-3">
            {[
              { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              { Icon: Linkedin, label: "LinkedIn", value: "manikanta-dabbati", href: profile.linkedin },
              { Icon: Github, label: "GitHub", value: "@Manikanta-Dabbati", href: profile.github },
              { Icon: MapPin, label: "Location", value: profile.location },
            ].map(({ Icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                 className="block glass hover-lift rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-cyan-400/30 text-white">
                    <Icon size={16} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
                    <div className="text-sm font-medium">{value}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={submit} className="lg:col-span-3 glass-strong rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name">
                <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:border-violet-400/60 transition" placeholder="Jane Doe" />
              </Field>
              <Field label="Email">
                <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:border-violet-400/60 transition" placeholder="you@company.com" />
              </Field>
            </div>
            <Field label="Message">
              <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full resize-none rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:border-violet-400/60 transition" placeholder="Tell me about the role or project…" />
            </Field>

            <motion.button
              whileTap={{ scale: 0.97 }}
              disabled={state !== "idle"}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-black hover-lift glow-primary disabled:opacity-70"
            >
              {state === "sending" && (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" /> Sending…</>)}
              {state === "sent" && (<><Check size={16}/> Opening mail client</>)}
              {state === "idle" && (<><Send size={16} className="transition-transform group-hover:translate-x-0.5" /> Send Message</>)}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</span>
      {children}
    </label>
  );
}
