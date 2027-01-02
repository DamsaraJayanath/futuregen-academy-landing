
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { Content } from "@/data/content";
import Image from "next/image";

type Props = {
  t: Content["nav"];
  onToggleLang: () => void;
};

export default function Navbar({ t, onToggleLang }: Props) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-navy text-white shadow-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3"
      >
        {/* Brand */}
        <a
  href="#home"
  className="flex shrink-0 items-center gap-2"
>
  <Image
    src="/logo/ymba_logo.png"
    alt="YMBA FutureGen logo"
    width={44}
    height={44}
    className="h-8 w-8 rounded-lg object-contain"
    priority
  />

  <span className="text-base font-bold sm:text-lg">
    YMBA FutureGen
  </span>
</a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-5 lg:flex">
          {t.items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Navigation actions */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Desktop registration button */}
          <a
            href="/register"
            className="hidden rounded-full bg-gold px-4 py-2 text-sm font-bold text-navy transition-colors hover:bg-yellow-300 lg:block"
          >
            {t.cta}
          </a>

          {/* Language switcher */}
          <button
            type="button"
            onClick={() => {
              onToggleLang();
              closeMenu();
            }}
            className="rounded-full border border-white/40 px-3 py-2 text-xs font-medium hover:bg-white/10 sm:text-sm"
          >
            {t.switchTo}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation menu" : t.menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
          >
            {open ? (
              <X size={23} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation menu */}
      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-white/20 bg-navy px-4 py-4 lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1">
            {t.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-white/10 hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile registration button */}
          <div className="mx-auto mt-3 max-w-6xl">
            <a
              href="/register"
              onClick={closeMenu}
              className="block w-full rounded-lg bg-gold px-4 py-3 text-center text-sm font-bold text-navy transition-colors hover:bg-yellow-300"
            >
              {t.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
