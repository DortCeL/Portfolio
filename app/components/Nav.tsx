"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useState, type MouseEvent } from "react";
import { HelloDialog } from "./HelloDialog";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#welcome", label: "Welcome", section: "welcome" },
  { href: "#about", label: "About", section: "about" },
  { href: "#stacks", label: "Stack", section: "stacks" },
  { href: "#projects", label: "Projects", section: "projects" },
] as const;

export function Nav({ email }: { email: string }) {
  const lenis = useLenis();
  const [activeSection, setActiveSection] = useState("welcome");
  const [menuOpen, setMenuOpen] = useState(false);
  const [helloOpen, setHelloOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["welcome", "about", "stacks", "projects", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        const sectionId = mostVisible?.target.id;
        if (!sectionId || sectionId === "contact") return;
        setActiveSection(sectionId);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const goToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);
    const section = document.querySelector(href);
    if (!(section instanceof HTMLElement)) return;
    if (lenis) {
      lenis.scrollTo(section, { offset: -76, duration: 1.15 });
      return;
    }
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="site-nav">
      <nav className="nav-links" aria-label="Primary">
        {navLinks.map((link) => {
          const active = activeSection === link.section;
          return (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              data-active={active}
              aria-current={active ? "page" : undefined}
              onClick={(event) => goToSection(event, link.href)}
            >
              {link.label}
            </a>
          );
        })}
      </nav>

      <div className="nav-tools">
        <ThemeToggle />
        <div className="nav-cta-wrap">
        <button
          type="button"
          data-hello-trigger
          className="nav-cta"
          aria-expanded={helloOpen}
          aria-haspopup="dialog"
          onClick={() => {
            setMenuOpen(false);
            setHelloOpen((open) => !open);
          }}
        >
          Say hello
        </button>
      </div>

      <button
        type="button"
        className="nav-burger"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => {
          setHelloOpen(false);
          setMenuOpen((open) => !open);
        }}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-sheet"
            initial={{ opacity: 0, y: -8, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -8, x: "-50%" }}
            transition={{ duration: 0.22 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-active={activeSection === link.section}
                onClick={(event) => goToSection(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {helloOpen && <HelloDialog open ownerEmail={email} onClose={() => setHelloOpen(false)} />}
    </header>
  );
}
