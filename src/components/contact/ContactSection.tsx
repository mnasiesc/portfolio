"use client";

// ─── ContactSection — Client Component ──────────────────────────────────────
// Direct contact section with one-click email copy & social links.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { Copy, Check } from "lucide-react";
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section id="contact" className="profile-links" aria-label={labels.contactHeading}>
      {socials.map((social) => <a key={social.href} href={social.href}>{social.label}</a>)}
      <button type="button" onClick={handleCopyEmail} aria-live="polite">
        {copied ? <Check size={13} /> : <Copy size={13} />}
        {copied ? labels.copiedEmail : labels.copyEmail}
      </button>
    </section>
  );
}
