import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import {
  User,
  // Briefcase,
  FolderGit2,
  Code2,
  GraduationCap,
  BadgeCheck,
  Code,
  Mail,
  Sun,
  Moon,
} from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { name: "Hero", href: "#hero", icon: User },
  // { name: "Services", href: "#services", icon: Briefcase },
  { name: "Projects", href: "#projects", icon: FolderGit2 },
  { name: "Technical Skills", href: "#technical-skills", icon: Code2 },
  { name: "Additional Skills", href: "#additional-skills", icon: Code },
  { name: "Education", href: "#education", icon: GraduationCap },
  { name: "Certificates", href: "#certificates", icon: BadgeCheck },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return saved;
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 60);

    if (latest > lastScrollY && latest > 150) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(latest);
  });

  return (
    <AnimatePresence mode="wait">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        <motion.nav
          layout
          className={`pointer-events-auto flex items-center justify-between transition-all duration-300 rounded-full horizon-glass px-6 py-3 border border-white/10 ${
            isScrolled
              ? "w-full max-w-xl md:w-[60%] shadow-2xl backdrop-blur-xl bg-background/60"
              : "w-[80%] max-w-5xl bg-background/30 backdrop-blur-md"
          }`}
        >
          {/* Start: Brand Logo / Name */}
          <a
            href="#hero"
            className="text-base font-semibold tracking-tight text-foreground hover:opacity-80 transition-opacity shrink-0"
          >
            Nakul
          </a>

          {/* Center: Grouped Navigation Links (Fixed Width Items to Prevent Flash/Hiding) */}
          <motion.div
            layout
            className="flex items-center justify-evenly flex-1 mx-4 md:mx-8"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative group p-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center min-w-[28px] h-7"
                  title={item.name}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {isScrolled ? (
                      <motion.div
                        key={`${item.name}-icon`}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center justify-center"
                      >
                        <Icon className="h-4 w-4" />
                      </motion.div>
                    ) : (
                      <motion.span
                        key={`${item.name}-text`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="whitespace-nowrap font-medium"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </a>
              );
            })}
          </motion.div>

          {/* End: Contact & Theme Toggle Group */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="flex items-center gap-1.5 text-xs md:text-sm font-medium px-3.5 py-1.5 rounded-full bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30 transition-all"
            >
              <Mail className="h-3.5 w-3.5" />
              <span className={isScrolled ? "hidden md:inline" : "inline"}>
                Contact
              </span>
            </a>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full cursor-pointer hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors border border-transparent hover:border-primary/20"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, scale: 0, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center text-primary"
                >
                  {theme === "dark" ? (
                    <Moon className="h-4 w-4" />
                  ) : (
                    <Sun className="h-4 w-4" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.nav>
      </motion.header>
    </AnimatePresence>
  );
}
