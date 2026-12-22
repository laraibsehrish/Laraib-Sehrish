"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { navItems } from "@/data/portfolio";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-3.5 w-5">
      <span
        className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${
          open ? "top-1.5 rotate-45" : "top-0"
        }`}
      />
      <span
        className={`absolute top-1.5 left-0 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${
          open ? "top-1.5 -rotate-45" : "top-3"
        }`}
      />
    </span>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
          open
            ? "border-accent text-accent"
            : "border-border text-foreground hover:border-accent hover:text-accent"
        }`}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <MenuIcon open={open} />
      </button>
      {open ? (
        <>
          {createPortal(
            <div
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm"
              onClick={closeMenu}
            />,
            document.body,
          )}
          <nav
            id={menuId}
            aria-label="Mobile"
            className="mobile-menu-panel absolute inset-x-4 top-full z-50 mt-3 rounded-2xl border border-border bg-card p-2 shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
          >
            <div
              aria-hidden="true"
              className="mx-3 mb-2 h-px bg-linear-to-r from-transparent via-accent to-transparent"
            />
            <ul className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="flex min-h-12 items-center justify-between rounded-xl px-3 text-base font-medium text-foreground transition-colors hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft focus-visible:text-accent"
                    onClick={closeMenu}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </span>
                    <span aria-hidden="true" className="text-accent">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      ) : null}
    </div>
  );
}
