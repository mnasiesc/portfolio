// ─── Header — Server Component ────────────────────────────────────────────────
// No "use client" here — this runs on the server and produces static HTML.
// It reads validated portfolio data and renders the masthead structure.
//
// The only interactive part (active link highlighting) is delegated to
// <NavLinks />, which is a small Client Component boundary.
//
// To change the header design entirely: edit ONLY this file.
// The nav data comes from the JSON-backed portfolio content.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { portfolio } from "@/lib/portfolio";
import { NavLinks } from "@/components/layout/NavLinks";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ViewSwitcher } from "@/components/layout/ViewSwitcher";

export function Header() {
  return (
    <header className="station-header sticky top-0 z-50">
      <div className="station-header-inner">
        <Link
          href="/"
          className="station-brand no-underline"
          aria-label={`${portfolio.site.name} — ${portfolio.writing.homeAriaLabel}`}
        >
          <span className="station-brand-name">{portfolio.site.name}</span>
          <span className="station-brand-role">{portfolio.site.role}</span>
        </Link>
        <div className="station-header-controls">
          <NavLinks items={portfolio.navigation} ariaLabel={portfolio.writing.primaryNavigationLabel} />
          <ViewSwitcher
            terminalLabel={portfolio.terminal.navLabel}
            visualLabel={portfolio.terminal.switchToVisualLabel}
          />
          <ThemeToggle labels={portfolio.writing} />
        </div>
      </div>
    </header>
  );
}
