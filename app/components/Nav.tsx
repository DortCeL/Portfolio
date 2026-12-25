"use client";

import { ArrowUpRight, FolderKanban, House, Layers, Mail, UserRound, type LucideIcon } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { HelloDialog } from "./HelloDialog";
import { ThemeToggle } from "./ThemeToggle";

const navLinks: readonly {
  href: string;
  label: string;
  section: string;
  icon: LucideIcon;
}[] = [
  { href: "#welcome", label: "Home", section: "welcome", icon: House },
  { href: "#about", label: "About", section: "about", icon: UserRound },
  { href: "#stacks", label: "Stack", section: "stacks", icon: Layers },
  { href: "#projects", label: "Projects", section: "projects", icon: FolderKanban },
];

export function Nav({ email }: { email: string }) {
  const [activeSection, setActiveSection] = useState("welcome");
  const [helloOpen, setHelloOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map(({ section }) => document.getElementById(section))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (sections.length === 0) return;

    // Native anchors land at the section's CSS scroll margin.
    let thresholds: number[] = [];
    let selected = -1;
    const update = () => {
      const next = Math.max(0, thresholds.findLastIndex(top => top <= window.scrollY));
      if (next !== selected) {
        selected = next;
        setActiveSection(sections[next].id);
      }
    };
    const measure = () => {
      const y = window.scrollY;
      thresholds = sections.map(section => {
        const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        return section.getBoundingClientRect().top + y - Math.max(margin + 1, window.innerHeight * 0.35);
      });
      update();
    };
    const observer = new ResizeObserver(measure);
    sections.forEach(section => observer.observe(section));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const goToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const section = document.querySelector(href);
    if (!(section instanceof HTMLElement)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.scrollIntoView({ behavior: "instant" });
      return;
    }
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="site-nav">
      <nav className="nav-links" aria-label="Primary">
        <span className="nav-slider" aria-hidden style={{
          width: `${100 / navLinks.length}%`,
          transform: `translateX(${navLinks.findIndex(link => link.section === activeSection) * 100}%)`,
        }} />
        {navLinks.map((link) => {
          const active = activeSection === link.section;
          return (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              data-active={active}
              aria-current={active ? "location" : undefined}
              onClick={(event) => goToSection(event, link.href)}
            >
              <link.icon className="nav-link-icon" aria-hidden strokeWidth={2} />
              {link.label}
            </a>
          );
        })}
      </nav>

      <div className="nav-tools">
        <ThemeToggle />
        <button
          type="button"
          data-hello-trigger
          className="nav-cta"
          aria-label="Say hello"
          aria-expanded={helloOpen}
          aria-haspopup="dialog"
          onClick={() => setHelloOpen((open) => !open)}
        >
          <Mail className="nav-mail" size={18} aria-hidden />
          <span className="nav-cta-label">Say hello</span>
          <ArrowUpRight className="nav-arrow" size={17} aria-hidden />
        </button>
      </div>

      {helloOpen && <HelloDialog open ownerEmail={email} onClose={() => setHelloOpen(false)} />}
    </header>
  );
}
