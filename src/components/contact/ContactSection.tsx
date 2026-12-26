"use client";

// ─── ContactSection — Client Component ──────────────────────────────────────
// Direct contact section with one-click email copy & social links.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { Copy, Check, ArrowUpRight, BookOpen } from "lucide-react";
import { getIconForSocial } from "@/components/layout/HeaderSocials";
import { SocialLink } from "@/types";

interface ContactSectionProps {
  socials: SocialLink[];
  labels: {
    contactHeading: string;
    contactDescription: string;
    contactFallbackEmail: string;
    contactEmailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    linksLabel: string;
  };
}

export function ContactSection({ socials, labels }: ContactSectionProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const emailSocial = socials.find((s) => s.label.toLowerCase().includes("email"));
  const emailAddress = emailSocial?.handle || labels.contactFallbackEmail;

  const [error, setError] = useState(false);
  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(true);
    }
  }

  return (
    <section id="contact" className="contact-panel-content">
      <div>
        <h2>{labels.contactHeading}</h2>
        <p>{labels.contactDescription}</p>
        <div className="contact-address">
          <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
          <button onClick={handleCopyEmail} aria-label={labels.copyEmail} title={labels.copyEmail}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
        <span role="status">
          {error ? "Select the address to copy it manually." : copied ? labels.copiedEmail : ""}
        </span>
      </div>
      <nav aria-label={labels.linksLabel}>
        {socials.filter((social) => social !== emailSocial).map(({ label, href, handle }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={handle}>
            {getIconForSocial(label) ?? <BookOpen size={15} />}
            {label}
            <ArrowUpRight size={14} />
          </a>
        ))}
      </nav>
    </section>
  );
}
