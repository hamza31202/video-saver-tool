"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
          <span className="brand-mark" aria-hidden="true">▶</span>
          <span>{SITE.name}<small>{SITE.tagline}</small></span>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
        <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
              {item.label}
            </Link>
          ))}
          <Link href="/#tool" className="nav-cta">Save a video</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">{SITE.name}</p>
          <p className="footer-note">
            A free browser tool to save videos you own — from a direct file link or your own
            device. Nothing is uploaded, nothing is tracked.
          </p>
        </div>
        <nav aria-label="Footer">
          <h3>Tool</h3>
          <Link href="/#tool">Video saver tool</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/formats">Supported formats</Link>
        </nav>
        <nav aria-label="Help">
          <h3>Help</h3>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <div>
          <h3>Rights reminder</h3>
          <p className="footer-note">
            Only download videos you own or have permission to save. Video Saver does not rip
            content from social-media platforms.
          </p>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}. Built with Next.js.</span>
        <span>Your files never leave your browser.</span>
      </div>
    </footer>
  );
}
