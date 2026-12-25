"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa6";
import { Colophon } from "./Colophon";
import { Signature } from "./Signature";
import { ContactForm } from "./ContactForm";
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
    { label: "GitHub", href: profile.github, Icon: FaGithub },
    { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
    { label: "Facebook", href: profile.facebook, Icon: FaFacebook },
    { label: "YouTube", href: profile.youtube, Icon: FaYoutube },
  ].filter((link) => Boolean(link.href));

  return (
    <>
      <section id="contact" aria-labelledby="contact-title">
        <div className="band-inner contact-layout">
          <div className="contact-details">
            <h2 id="contact-title">Contact <em>me.</em></h2>
            <div className="contact-email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span role="status" className="sr-only">{copied && "Copied!"}</span>
            </div>
            <nav className="contact-socials" aria-label="Social profiles">
              {links.map(({ label, href, Icon }) => (
                <a key={label} data-platform={label} href={href} target="_blank" rel="noreferrer">
                  <span>
                    <ArrowUpRight size={14} aria-hidden />
                    <Icon aria-hidden />
                    {label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
          <ContactForm ownerEmail={profile.email} />
        </div>
      </section>
      <footer className="site-footer">
        <div className="band-inner footer-inner">
          <Signature />
          <p>&copy; {new Date().getFullYear()} {profile.fullName}</p>
          <p>{profile.role} &middot; {profile.location}</p>
          <Colophon profile={profile} />
        </div>
      </footer>
    </>
  );
}
