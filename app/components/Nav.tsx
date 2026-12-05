"use client";

import { useLenis } from "lenis/react";
import { FolderKanban, House, Layers, UserRound, type LucideIcon } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { HelloDialog } from "./HelloDialog";
import { ThemeToggle } from "./ThemeToggle";

const navLinks: readonly {
  href: string;
  label: string;
  section: string;
  icon: LucideIcon;
}[] = [
  { href: "#welcome", label: "Welcome", section: "welcome", icon: House },
  { href: "#about", label: "About", section: "about", icon: UserRound },
  { href: "#stacks", label: "Stack", section: "stacks", icon: Layers },
  { href: "#projects", label: "Projects", section: "projects", icon: FolderKanban },
];

export function Nav({ email }: { email: string }) {
  const lenis = useLenis();
  const [activeSection, setActiveSection] = useState("welcome");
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

  const goToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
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
          <span className="nav-cta-shine" aria-hidden="true" />
          <svg className="nav-cta-icon" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.5" y="5.5" width="17" height="13" rx="2.4" />
            <path d="M4.2 7.4 12 12.6l7.8-5.2" />
          </svg>
          <span className="nav-cta-label" aria-hidden="true">
            Say hello
          </span>
        </button>
      </div>

      {helloOpen && <HelloDialog open ownerEmail={email} onClose={() => setHelloOpen(false)} />}
    </header>
  );
}
