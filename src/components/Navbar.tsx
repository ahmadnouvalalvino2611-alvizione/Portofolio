
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navigation, profile } from "../data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem("portfolio-theme") !== "light");

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <nav className="sticky top-0 z-20 flex min-h-20 items-center gap-4 border-b border-white/10 bg-[#0b1220]/90 px-6 backdrop-blur md:px-[8vw]" aria-label="Navigasi utama">
      <a
        href="#home"
        className="mr-auto flex items-center gap-3"
        onClick={() => setIsOpen(false)}
      >
        <span className="text-lg font-bold tracking-tight text-[#f8fafc]">{profile.firstName}<span className="text-[#f6d45a]">.</span></span>
        <span className="flex flex-col leading-tight">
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
        className={`${isOpen ? "flex" : "hidden"} absolute left-0 right-0 top-20 flex-col gap-1 border-b border-white/10 bg-[#0b1220] px-5 py-3 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
      >
        {navigation.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded px-3 py-2 text-sm text-[#a5a39b] transition hover:bg-[#ff6b3d] hover:text-[#080d1c]"
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        className="order-2 grid size-9 place-items-center rounded-full border border-white/15 text-[#f6d45a] transition hover:border-[#f6d45a] hover:text-[#f6d45a] md:order-none"
        onClick={() => setIsDark((current) => !current)}
        aria-label={isDark ? "Aktifkan light mode" : "Aktifkan dark mode"}
        title={isDark ? "Light mode" : "Dark mode"}
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>

    </nav>
  );
}
