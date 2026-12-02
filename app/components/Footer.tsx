"use client";

import { useState } from "react";
import type { Profile } from "../data/types";
import { WaveBot } from "./creatures/Cast";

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
  ];

  const belt = ["Open to internships", profile.location, "Full stack", "Let's talk", profile.nickname];

  return (
    <footer id="contact" className="site-footer">
      <div className="band-inner">
        <div className="footer-head">
          <div>
            <p className="kicker">Contact</p>
            <h2 className="footer-title">If you&apos;re hiring, I&apos;d like to build with you.</h2>
          </div>
          <WaveBot className="footer-mascot" />
        </div>
        <button type="button" className="footer-email" onClick={copyEmail}>
          {copied ? "Copied" : profile.email}
        </button>
        <div className="footer-links" style={{ marginTop: "1.4rem" }}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="btn btn-ghost"
              {...(link.download
                ? { download: "Ismail_Hossain_Resume.pdf" }
                : { target: "_blank", rel: "noreferrer" })}
            >
              {link.label}
            </a>
          ))}
          <a className="btn btn-ghost" href="#welcome">
            Back to top
          </a>
        </div>
        <p className="footer-note">
          YouTube is gaming montages. The rest of this page is the work.
        </p>
      </div>

      <div className="belt-wrap" style={{ marginTop: "3.5rem" }} aria-hidden>
        <div className="belt">
          <div className="belt-track">
            {[0, 1].map((copy) => (
              <div className="belt-group" key={copy}>
                {belt.map((phrase) => (
                  <span key={`${copy}-${phrase}`}>
                    {phrase}
                    <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="legal">© {new Date().getFullYear()} {profile.fullName}</p>
    </footer>
  );
}
