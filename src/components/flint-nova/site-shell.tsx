import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navItems } from "@/lib/flint-nova/site-content";
import { MobileNav } from "./mobile-nav";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            className="group inline-flex items-center gap-3"
            href="/"
            aria-label="Flint Nova home"
          >
            <span className="grid h-12 w-10 shrink-0 place-items-center">
              <Image
                alt=""
                className="h-full w-full object-contain"
                height={872}
                priority
                src="/flint-nova-mark-transparent.png"
                width={678}
              />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-semibold">Flint Nova</span>
              <span className="block text-sm text-muted">AI engineering company</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <Link
                className="text-sm font-medium text-foreground/76 transition hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            className="hidden items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,92,49,0.18)] transition hover:bg-primary-strong lg:inline-flex"
            href="/contact"
          >
            Talk to Us
            <ArrowUpRight size={16} />
          </Link>

          <MobileNav items={navItems} />
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-border bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-9 shrink-0 place-items-center">
                <Image
                  alt=""
                  className="h-full w-full object-contain"
                  height={870}
                  src="/flint-nova-mark-white.png"
                  width={676}
                />
              </span>
              <p className="text-lg font-semibold">Flint Nova Technologies</p>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-6 text-background/72">
              An AI engineering company building products, professional
              services and open-source software for modern businesses.
            </p>
          </div>
          <div className="grid gap-2 text-sm text-background/72 sm:grid-cols-2 md:text-right">
            {navItems.map((item) => (
              <Link
                className="transition hover:text-background"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
            <Link className="transition hover:text-background" href="/knowledge-pack">
              AI Knowledge Pack
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
