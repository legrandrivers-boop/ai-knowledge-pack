"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { NavItem } from "@/lib/flint-nova/site-content";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border/80 bg-surface/90 text-foreground shadow-[0_10px_30px_rgba(18,25,23,0.06)]"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full border-b border-border/70 bg-background/96 px-4 py-4 shadow-[0_20px_60px_rgba(18,25,23,0.08)] backdrop-blur-xl"
        >
          <div className="grid gap-2">
            {items.map((item) => (
              <Link
                className="rounded-md border border-border/70 bg-surface/86 px-4 py-3 text-sm font-semibold text-foreground"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="rounded-md bg-primary px-4 py-3 text-center text-sm font-semibold text-white"
              href="/contact"
              onClick={() => setOpen(false)}
            >
              Talk to Us
            </Link>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
