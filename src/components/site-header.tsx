"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./language-switcher"; // Add this
import { useLanguage } from "../context/language-context"; // Add this

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage(); // Get translations
  const headerRef = useRef<HTMLElement>(null);

  const navigation = [
    { label: t.home, href: "/" },
    { label: t.about, href: "/about" },
    { label: t.projects, href: "/#projects" },
    { label: t.contact, href: "/#contact" },
  ];

  // Close the mobile menu with Escape or a tap outside the header.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      {/* ... keep your existing logo ... */}

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
        {/* Add the language switcher here */}
        <LanguageSwitcher />
      </nav>

      {/* Hamburger menu — only visible on small screens (see .mobile-menu-button in globals.css). */}
      <button
        type="button"
        className="mobile-menu-button"
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-site-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
      </button>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-site-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -7 }}
            transition={{ duration: 0.18 }}
          >
            {navigation.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setIsMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className="mobile-nav__languages">
              <LanguageSwitcher />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
