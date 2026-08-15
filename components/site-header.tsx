"use client";

import { MobileNavigation } from "@/components/mobile-navigation";
import { SiteLogo } from "@/components/site-logo";
import { WelcomeBar } from "@/components/welcome-bar";
import { navItems } from "@/data/site-content";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return <HeaderBar key={pathname} pathname={pathname} />;
}

function HeaderBar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ocean/10 bg-paper/90 shadow-[0_8px_30px_rgba(7,59,76,0.06)] backdrop-blur-md">
      <WelcomeBar />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <SiteLogo />
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold tracking-wide motion-safe:transition-colors ${
                  active
                    ? "bg-ocean text-paper"
                    : "text-ink-soft hover:bg-sand hover:text-ocean"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/places"
            className="hidden rounded-full bg-coral px-4 py-2 text-sm font-bold text-white shadow-sm motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:inline-flex"
          >
            Explore Places
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-ocean/15 bg-paper text-ocean lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="mobile-navigation">
        <MobileNavigation open={open} pathname={pathname} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
}
