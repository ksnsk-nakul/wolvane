import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

export interface NavItem {
  name: string;
  href: string;
}

interface NavbarProps {
  navItems?: NavItem[];
}

const defaultNavItems: NavItem[] = [
  { name: "Hero", href: "#top" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar({ navItems = defaultNavItems }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("#top");

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.substring(1));
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    }, observerOptions);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [navItems]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          onClick={(e) => handleScroll(e, "#top")}
          className="font-semibold text-lg tracking-tight"
        >
          Nakul
        </a>
        <ul className="flex items-center gap-6 text-sm font-medium">
          {navItems.map((nav) => {
            const isActive = activeSection === nav.href;
            return (
              <li key={nav.name} className="relative py-1">
                <a
                  href={nav.href}
                  onClick={(e) => handleScroll(e, nav.href)}
                  className={`transition-colors duration-200 ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {nav.name}
                </a>
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}