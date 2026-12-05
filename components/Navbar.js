"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Services", href: "#services" },
];

const activeSectionLinks = [
  ...navLinks,
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsScrolled(scrollTop > 8);
      setScrollProgress(
        scrollable > 0 ? Math.min(100, (scrollTop / scrollable) * 100) : 0,
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = activeSectionLinks
      .map((link) => ({
        label: link.label,
        element: document.getElementById(link.href.slice(1)),
      }))
      .filter((section) => section.element);
    const intersectingSections = new Set();
    let observer;
    let resizeTimeout;

    const observeSections = () => {
      observer?.disconnect();
      intersectingSections.clear();

      const headerHeight = Math.round(
        menuButtonRef.current?.closest("header")?.getBoundingClientRect()
          .height ?? 80,
      );
      const viewportHeight = window.innerHeight;
      const activationBottom = Math.max(
        headerHeight + 1,
        Math.round(viewportHeight * 0.35),
      );
      const bottomMargin = Math.max(0, viewportHeight - activationBottom);

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              intersectingSections.add(entry.target);
            } else {
              intersectingSections.delete(entry.target);
            }
          });

          let currentSection;
          sections.forEach((section) => {
            if (intersectingSections.has(section.element)) {
              currentSection = section;
            }
          });

          if (currentSection) {
            setActiveLink((current) =>
              current === currentSection.label ? current : currentSection.label,
            );
          }
        },
        {
          rootMargin: `-${headerHeight}px 0px -${bottomMargin}px 0px`,
          threshold: 0,
        },
      );

      sections.forEach((section) => observer.observe(section.element));
    };

    observeSections();

    const handleResize = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(observeSections, 120);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(resizeTimeout);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const handleNavigate = (event, link) => {
    const target = document.getElementById(link.href.slice(1));

    event.preventDefault();
    setIsOpen(false);

    if (!target) return;

    setActiveLink(link.label);

    const scrollBehavior = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? "auto"
      : "smooth";

    if (link.href === "#home") {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    } else {
      const headerHeight =
        menuButtonRef.current?.closest("header")?.getBoundingClientRect()
          .height ?? 0;
      const targetTop =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: scrollBehavior,
      });
    }

    window.history.replaceState(null, "", link.href);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        isScrolled
          ? "border-line bg-base/85 shadow-2xl shadow-black/40"
          : "border-white/5 bg-base/40"
      }`}
    >
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-base"
      >
        Skip to content
      </a>

      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        {/* Brand */}
        <a
          href="#home"
          onClick={(event) => handleNavigate(event, navLinks[0])}
          className="group flex w-fit items-center gap-2.5 rounded-lg"
          aria-label="DEEP.DEV — home"
        >
          <span className="h-2 w-2 rounded-full bg-accent shadow-md shadow-accent/50 transition-transform duration-300 group-hover:scale-125" />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            DEEP<span className="text-accent">.</span>DEV
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-white/5 bg-surface/60 p-1 lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeLink === link.label;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleNavigate(event, link)}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium uppercase tracking-widest transition-colors duration-300 ${
                  isActive
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className={`h-1 w-1 rounded-full transition-colors duration-300 ${
                    isActive
                      ? "bg-accent"
                      : "bg-white/20 group-hover:bg-white/60"
                  }`}
                />
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop contact */}
        <div className="hidden justify-end lg:flex">
          <a
            href="#contact"
            onClick={(event) =>
              handleNavigate(event, { label: "Contact", href: "#contact" })
            }
            aria-current={activeLink === "Contact" ? "location" : undefined}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-base shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-xl hover:shadow-accent/30"
          >
            Contact
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center justify-self-end rounded-full border border-line bg-surface/70 text-white transition-colors duration-300 hover:border-accent/40 hover:text-accent lg:hidden"
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`absolute inset-x-0 top-full px-4 pb-4 transition-all duration-300 lg:hidden ${
          isOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Mobile"
            className="rounded-3xl border border-line bg-surface p-2 shadow-2xl shadow-black/60"
          >
            {navLinks.map((link, index) => {
              const isActive = activeLink === link.label;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleNavigate(event, link)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-12 items-center justify-between rounded-2xl px-4 transition-colors duration-300 ${
                    isActive
                      ? "bg-accent/10 text-accent"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium tracking-wide">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-50"
                    aria-hidden="true"
                  />
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={(event) =>
                handleNavigate(event, { label: "Contact", href: "#contact" })
              }
              aria-current={activeLink === "Contact" ? "location" : undefined}
              className="mt-1 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-4 text-sm font-semibold text-base transition-colors duration-300 hover:bg-accent-soft"
            >
              Contact
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>

      {/* Scroll progress */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 bg-accent shadow-[0_0_12px_rgba(163,230,53,0.8)]"
        style={{ width: `${scrollProgress}%` }}
      />
    </header>
  );
}
