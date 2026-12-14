import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { profile } from "./data";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10 px-4">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-black font-bold text-sm">J3</span>
          <div className="text-sm">
            <div className="font-semibold">Manikanta Dabbati</div>
            <div className="text-xs text-muted-foreground">© {new Date().getFullYear()} All rights reserved.</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {[
            { Icon: Github, href: profile.github, label: "GitHub" },
            { Icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
            { Icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a key={label} aria-label={label} href={href} target="_blank" rel="noreferrer"
               className="grid h-10 w-10 place-items-center rounded-full glass text-white hover:bg-white/10 hover:scale-110 transition">
              <Icon size={16} />
            </a>
          ))}
        </div>

        <div className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
          Built with <Heart size={12} className="text-rose-400 fill-rose-400" /> using React & Tailwind
        </div>
      </div>
    </footer>
  );
}
