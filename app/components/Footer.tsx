"use client";

import { useState } from "react";
import type { Profile } from "../data/types";

export function Footer({ profile }: { profile: Profile }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "Resume", href: profile.resume, download: true },
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Facebook", href: profile.facebook },
    { label: "YouTube", href: profile.youtube },
  ].filter((link) => Boolean(link.href));

  return (
    <footer id="contact" className="site-footer">
      <div className="band-inner footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-name">{profile.fullName}</p>
            <p className="footer-role">{profile.role}</p>
            <p className="footer-place">{profile.location}</p>
          </div>

          <div className="footer-contact">
            <button type="button" className="footer-email" onClick={copyEmail}>
              {copied ? "Email copied" : profile.email}
            </button>
            <div className="footer-links">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-link"
                  {...(link.download
                    ? { download: "Ismail_Hossain_Resume.pdf" }
                    : { target: "_blank", rel: "noreferrer" })}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="legal">© {new Date().getFullYear()} {profile.fullName}</p>
          <a className="footer-top" href="#welcome">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
