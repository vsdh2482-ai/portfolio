
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown
} from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Design", href: "#design" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      darkMode
    );

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50
      bg-white/90 dark:bg-slate-950/90
      backdrop-blur-lg border-b
      border-slate-200 dark:border-slate-800">

      <nav className="w-340 mx-auto px-5 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="text-xl md:text-2xl font-bold
            tracking-tight text-slate-900
            dark:text-white"
          >
            Vinod K. Vishwakarma
            <span className="text-blue-600">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium
                text-slate-600 dark:text-slate-300
                hover:text-blue-600 dark:hover:text-blue-400
                transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
              className="p-2.5 rounded-full cursor-pointer
              bg-slate-100 dark:bg-slate-800
              text-slate-700 dark:text-yellow-400
              hover:bg-slate-200 dark:hover:bg-slate-700
              transition-all"
            >
              {darkMode ? (
                <Sun size={20} />
              ) : (
                <Moon size={20} />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="lg:hidden p-2 rounded-lg
              text-slate-800 dark:text-white
              hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {menuOpen ? (
                <X size={25} />
              ) : (
                <Menu size={25} />
              )}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all
          duration-300 ease-in-out
          ${menuOpen
            ? "max-h-96 opacity-100 pb-5"
            : "max-h-0 opacity-0"
          }`}
        >

          <div className="flex flex-col gap-1 pt-3 border-t
            border-slate-200 dark:border-slate-800">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg text-sm
                font-medium text-slate-700
                dark:text-slate-300
                hover:bg-blue-50 dark:hover:bg-slate-800
                hover:text-blue-600 dark:hover:text-blue-400
                transition-all"
              >
                {link.name}
              </a>
            ))}

          </div>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
