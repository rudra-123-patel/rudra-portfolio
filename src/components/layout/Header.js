"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { Menu, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const navFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const activeHrefRef = useRef("#home");
  const navListRef = useRef(null);
  const indicatorRef = useRef(null);
  const linkRefs = useRef({});
  const scrollLockUntilRef = useRef(0);
  const hasPositionedIndicatorRef = useRef(false);

  useEffect(() => {
    activeHrefRef.current = activeHref;
  }, [activeHref]);

  const syncIndicator = useCallback((href, immediate = false) => {
    const list = navListRef.current;
    const indicator = indicatorRef.current;
    const activeLink = linkRefs.current[href];
    if (!list || !indicator || !activeLink) return;

    const listRect = list.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width === 0) return;

    const targetX = linkRect.left - listRect.left;
    const targetWidth = linkRect.width;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (immediate || reducedMotion || !hasPositionedIndicatorRef.current) {
      hasPositionedIndicatorRef.current = true;
      gsap.set(indicator, {
        x: targetX,
        width: targetWidth,
        opacity: 1,
      });
      return;
    }

    gsap.to(indicator, {
      x: targetX,
      width: targetWidth,
      opacity: 1,
      duration: 0.34,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  useGSAP(
    () => {
      syncIndicator(activeHref, !hasPositionedIndicatorRef.current);
    },
    { scope: navListRef, dependencies: [activeHref, syncIndicator] }
  );

  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => ({
        href: item.href,
        el: document.getElementById(item.href.slice(1)),
      }))
      .filter((item) => Boolean(item.el));

    if (sections.length === 0) return;

    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;

      if (performance.now() < scrollLockUntilRef.current) {
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (atBottom) {
        setActiveHref(sections[sections.length - 1].href);
        return;
      }

      const probeY = Math.min(window.innerHeight * 0.3, 220);
      let currentHref = sections[0].href;

      for (const section of sections) {
        const rect = section.el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentHref = section.href;
        }
      }

      setActiveHref(currentHref);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    const handleResize = () => {
      scheduleUpdate();
      syncIndicator(activeHrefRef.current, true);
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (sections.some((section) => section.href === hash)) {
        scrollLockUntilRef.current = performance.now() + 700;
        setActiveHref(hash);
      } else {
        scheduleUpdate();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [syncIndicator]);

  const handleNavClick = (href, closeMobile = false) => {
    scrollLockUntilRef.current = performance.now() + 700;
    setActiveHref(href);
    if (closeMobile) {
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-6">
        <Link
          href="#home"
          onClick={() => handleNavClick("#home", true)}
          className="group inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.02em] text-foreground transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125 motion-reduce:transform-none"
            aria-hidden="true"
          />
          <span>{siteConfig.name}</span>
        </Link>

        <div className="flex items-center gap-4 md:gap-6">
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul
              ref={navListRef}
              className={`${navFont.className} relative flex items-center gap-7 text-[11.5px] font-medium tracking-[0.1em] uppercase`}
            >
              {siteConfig.nav.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      ref={(el) => {
                        linkRefs.current[item.href] = el;
                      }}
                      onClick={() => handleNavClick(item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative inline-block py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                        isActive
                          ? "text-foreground"
                          : "text-muted hover:text-accent"
                      }`}
                    >
                      <span>{item.label}</span>
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-accent/60 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}

              <li
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-accent opacity-0"
              />
            </ul>
          </nav>

          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-border/80 md:block"
          />

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors duration-200 hover:border-accent/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border/80 bg-background px-6 py-3 md:hidden"
        >
          <ul className="divide-y divide-border/60">
            {siteConfig.nav.map((item, index) => {
              const isActive = activeHref === item.href;
              const num = String(index).padStart(2, "0");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item.href, true)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between py-3 text-sm font-medium tracking-[0.01em] transition-colors duration-200 ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-accent"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? "text-accent" : "text-muted"
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`${navFont.className} text-xs font-medium tracking-[0.1em] uppercase`}
                      >
                        {item.label}
                      </span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
