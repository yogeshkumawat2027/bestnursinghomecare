"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import logo from "../assets/logo/BNHC_logo.png";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About Us" },
  { href: "#blogs", label: "Blogs" },
];

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="whatsapp-icon" viewBox="0 0 448 512" fill="currentColor">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68-4.4-7C48.4 323.7 38 289.7 38 254.2 38 152.6 120.7 70 222.3 70c49.3 0 95.7 19.2 130.6 54.1 34.9 34.9 57.2 81.3 57.1 130.6 0 101.6-85.5 184-186.1 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.7c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.5-19.4 18.9-19.4 46.1 0 27.2 19.9 53.5 22.6 57.2 2.8 3.7 39.1 59.7 94.8 83.7 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.4-5-3.8-10.6-6.6z" />
    </svg>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Best Nursing Home Care home">
          <Image src={logo} alt="" width={42} height={42} priority />
          <span className="brand-name">BEST NURSING HOME CARE</span>
        </a>
        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          id="site-navigation"
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeMenu();
              menuButtonRef.current?.focus();
            }
          }}
        >
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a
            className="mobile-menu-contact"
            href="https://wa.me/919602219998"
            target="_blank"
            rel="noreferrer"
            aria-label="Message Best Nursing Home Care on WhatsApp at +91 96022 19998"
            onClick={closeMenu}
          >
            <WhatsAppIcon />
            <span>+91 96022 19998</span>
          </a>
        </nav>
        <a
          className="header-whatsapp"
          href="https://wa.me/919602219998"
          target="_blank"
          rel="noreferrer"
          aria-label="Message Best Nursing Home Care on WhatsApp at +91 96022 19998"
        >
          <WhatsAppIcon />
          <span className="whatsapp-number">+91 96022 19998</span>
        </a>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
