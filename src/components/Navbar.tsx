
import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navigation } from "../data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem("portfolio-theme") !== "light");

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const button = event.currentTarget.getBoundingClientRect();
    const nextIsDark = !isDark;
    root.style.setProperty("--theme-origin-x", `${button.left + button.width / 2}px`);
    root.style.setProperty("--theme-origin-y", `${button.top + button.height / 2}px`);
    root.style.setProperty("--theme-transition-color", nextIsDark ? "#080808" : "#f4f5f2");

    const startViewTransition = (document as Document & {
      startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
    }).startViewTransition;

    const clearTransition = () => {
      root.classList.remove("theme-transition");
      root.style.removeProperty("--theme-origin-x");
      root.style.removeProperty("--theme-origin-y");
      root.style.removeProperty("--theme-transition-color");
    };

    if (!startViewTransition) {
      root.classList.add("theme-transition");
      setIsDark(nextIsDark);
      window.setTimeout(clearTransition, 320);
      return;
    }

    try {
      const transition = startViewTransition(() => flushSync(() => setIsDark(nextIsDark)));
      void transition.finished.then(clearTransition, clearTransition);
    } catch {
      root.classList.add("theme-transition");
      setIsDark(nextIsDark);
      window.setTimeout(clearTransition, 320);
    }
  };

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <nav className="sticky top-0 z-40 flex min-h-20 items-center gap-4 border-b border-white/10 bg-[#0b1220]/90 px-6 backdrop-blur md:px-[8vw]" aria-label="Navigasi utama">
      <a
        href="#home"
        className="mr-auto flex items-center gap-3"
        onClick={() => setIsOpen(false)}
      >
        <span className="text-lg font-bold tracking-tight text-[#f8fafc]">Web Portofolio</span>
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
        className="theme-toggle relative z-50 order-2 grid size-9 cursor-pointer place-items-center rounded-full border border-white/15 text-[#f6d45a] transition hover:border-[#f6d45a] hover:text-[#f6d45a] md:order-none"
        onClick={toggleTheme}
        aria-label={isDark ? "Aktifkan light mode" : "Aktifkan dark mode"}
        aria-pressed={isDark}
        title={isDark ? "Light mode" : "Dark mode"}
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>

    </nav>
  );
}
