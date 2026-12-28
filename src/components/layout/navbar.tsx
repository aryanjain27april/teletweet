"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled
          ? "border-navy/10 bg-white/90 backdrop-blur-md"
          : "border-transparent bg-white",
      )}
    >
      <nav className="container-tight flex h-16 items-center justify-between">
        <a href="#top" aria-label="TeleTweet Marketix home">
          <Logo />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-navy/70 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phonePrimary.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-medium text-navy/70 hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            {site.phonePrimary}
          </a>
          <a href="#demo">
            <Button size="sm">Get Free Demo</Button>
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-navy/10 bg-white lg:hidden">
          <div className="container-tight flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-navy/80 hover:bg-navy/5"
              >
                {item.label}
              </a>
            ))}
            <a href="#demo" onClick={() => setOpen(false)} className="mt-2">
              <Button className="w-full">Get Free Demo</Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
