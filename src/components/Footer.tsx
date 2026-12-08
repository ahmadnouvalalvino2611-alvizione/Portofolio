/* oxlint-disable react/purity */
import { GitBranch, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 text-sm text-[#91a0b6] md:px-[6vw]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
      <a href="#home" className="text-lg font-bold tracking-tight text-[#f1f0eb]">{profile.firstName}<span className="text-green-400">.</span></a>
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      <div className="flex items-center gap-2">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-9 place-items-center rounded-full border border-white/10 transition hover:border-green-300/50 hover:bg-green-400/10 hover:text-green-300"><GitBranch size={16} /></a>
        <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-9 place-items-center rounded-full border border-white/10 text-xs font-bold transition hover:border-green-300/50 hover:bg-green-400/10 hover:text-green-300">IG</a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-9 place-items-center rounded-full border border-white/10 transition hover:border-green-300/50 hover:bg-green-400/10 hover:text-green-300"><Mail size={16} /></a>
      </div>
      </div>
    </footer>
  );
}
