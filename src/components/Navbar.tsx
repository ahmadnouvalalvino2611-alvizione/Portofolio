
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, profile } from "../data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-20 flex min-h-[72px] items-center gap-4 border-b border-white/10 bg-[#151515]/90 px-5 backdrop-blur md:px-[6vw]">
      <a
        href="#home"
        className="mr-auto flex items-center gap-3"
        onClick={() => setIsOpen(false)}
      >
        <span className="grid size-9 place-items-center rounded-full bg-[#c9f31d] text-xs font-bold text-[#151515]">AN</span>
        <span className="flex flex-col leading-tight">
          <strong className="text-sm">Ahmad Nouval</strong>
          <small className="hidden text-[10px] text-[#a5a39b] sm:block">{profile.major} · {profile.school}</small>
        </span>
      </a>

      <button
        type="button"
        className="order-3 rounded border border-white/15 p-2 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      <div
        id="primary-navigation"
        className={`${isOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[72px] flex-col gap-1 border-b border-white/10 bg-[#151515] px-5 py-3 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
      >
        {navigation.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded px-3 py-2 text-sm text-[#a5a39b] transition hover:bg-[#c9f31d] hover:text-[#151515]"
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="hidden items-center gap-1 rounded border border-[#f1f0eb] px-3 py-2 text-xs transition hover:border-[#c9f31d] hover:bg-[#c9f31d] hover:text-[#151515] sm:flex">
          GitHub <ArrowUpRight size={15} />
        </a>
      </div>
    </nav>
  );
}
