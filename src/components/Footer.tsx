/* oxlint-disable react/purity */
import { GitBranch, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-5 border-t border-white/10 px-6 py-8 text-sm text-[#a5a39b] md:flex-row md:px-[6vw]">
      <a href="#home" className="text-lg font-bold text-[#f1f0eb]">{profile.firstName}<span className="text-[#c9f31d]">.</span></a>
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      <div className="flex gap-4">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitBranch /></a>
        <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
        <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
      </div>
    </footer>
  );
}
