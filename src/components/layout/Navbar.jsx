"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";

import Logo from "../common/Logo";
import WhatsAppButton from "../common/WhatsAppButton";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        data-testid="site-navbar"
        className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface/90 backdrop-blur-2xl"
      >
        {/* NAVBAR */}
        <div className="relative mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between px-5 sm:px-8">
          {/* LOGO */}
          <Link
            href="/"
            data-testid="nav-logo-link"
            aria-label="Elegant Computers - Home"
            className="flex items-center"
          >
            <Logo size={64} />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`nav-link-${link.label
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
                className={`group relative py-2 text-[13px] font-semibold tracking-wide transition-colors ${
                  isActive(link.href)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}

                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-px bg-electric transition-all duration-300 ${
                    isActive(link.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">
            <WhatsAppButton
              size="sm"
              label="WhatsApp Us"
              testId="nav-whatsapp-cta"
              className="hidden md:inline-flex"
            />

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              data-testid="nav-mobile-toggle"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white/60 text-foreground transition-colors hover:border-electric/60 lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/*
        MOBILE MENU
        Kept OUTSIDE <header> on purpose. The header uses backdrop-blur,
        and backdrop-filter makes "fixed" children size themselves to the
        header (72px) instead of the screen, which hid every link but Home.
        z-40 keeps the header bar and close button on top of the menu.
      */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-surface lg:hidden"
          >
            {/* BACKGROUND EFFECT */}
            <div
              className="spotlight pointer-events-none absolute inset-0"
              aria-hidden="true"
            />

            {/* MENU CONTENT */}
            <div 
             data-lenis-prevent
            className="relative mt-[72px] flex flex-1 flex-col justify-between overflow-y-auto px-6 pb-10 pt-8">
              {/* NAVIGATION LINKS */}
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 * i + 0.1,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      data-testid={`nav-mobile-link-${link.label
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      className={`flex items-center justify-between border-b border-border py-4 font-display text-2xl font-bold tracking-tight ${
                        isActive(link.href)
                          ? "text-electric-deep"
                          : "text-foreground"
                      }`}
                    >
                      {link.label}

                      <span className="font-mono text-[10px] text-muted-foreground">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}

                {/* CCTV LINK */}
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.06 * NAV_LINKS.length + 0.1,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href="/cctv-installation"
                    data-testid="nav-mobile-link-cctv"
                    className={`flex items-center justify-between border-b border-border py-4 font-display text-2xl font-bold tracking-tight ${
                      isActive("/cctv-installation")
                        ? "text-electric-deep"
                        : "text-foreground"
                    }`}
                  >
                    CCTV Installation

                    <span className="font-mono text-[10px] text-muted-foreground">
                      0{NAV_LINKS.length + 1}
                    </span>
                  </Link>
                </motion.div>
              </nav>

              {/* CONTACT DETAILS */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-10 space-y-4"
              >
                <div className="space-y-3 font-mono text-xs text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-electric-deep" />
                    {BUSINESS.phoneDisplay}
                  </p>

                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-electric-deep" />
                    {BUSINESS.addressLine}
                  </p>
                </div>

                {/* MOBILE WHATSAPP */}
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  size="md"
                  testId="nav-mobile-whatsapp"
                  className="w-full"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}