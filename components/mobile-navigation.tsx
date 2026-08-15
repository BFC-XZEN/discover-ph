"use client";

import { navItems } from "@/data/site-content";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";

type MobileNavigationProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation({ open, pathname, onClose }: MobileNavigationProps) {
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !focusable || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 top-[6.5rem] z-40 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${menuId}-title`}
      id={menuId}
    >
      <button
        type="button"
        className="absolute inset-0 bg-ocean/55"
        aria-label="Close menu"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="absolute inset-x-0 top-0 max-h-[calc(100vh-6.5rem)] overflow-y-auto border-b border-ocean/10 bg-paper px-4 py-5 shadow-xl"
      >
        <h2 id={`${menuId}-title`} className="sr-only">
          Site menu
        </h2>
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold ${
                      active ? "bg-ocean text-paper" : "text-ink hover:bg-sand"
                    }`}
                    aria-current={active ? "page" : undefined}
                    onClick={onClose}
                  >
                    {item.label}
                    {active ? (
                      <span className="text-xs tracking-[0.2em] uppercase">Here</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/places"
                className="flex items-center justify-center rounded-full bg-coral px-4 py-3 text-base font-bold text-white"
                onClick={onClose}
              >
                Explore Places
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
