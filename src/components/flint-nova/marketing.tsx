import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GitBranch } from "lucide-react";
import type { ContentCard } from "@/lib/flint-nova/site-content";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: {
    href: string;
    label: string;
  };
  secondaryCta?: {
    href: string;
    label: string;
  };
};

export function Hero({
  description,
  eyebrow,
  primaryCta,
  secondaryCta,
  title,
}: HeroProps) {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden border-b border-border bg-background">
      <Image
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[62%_center]"
        fill
        priority
        sizes="100vw"
        src="/architectural-hero.jpg"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(248,247,242,0.98)_0%,rgba(248,247,242,0.94)_28%,rgba(248,247,242,0.58)_52%,rgba(248,247,242,0.08)_78%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-[linear-gradient(0deg,var(--background)_0%,rgba(248,247,242,0)_100%)]" />
      <div className="mx-auto grid min-h-[82vh] max-w-7xl items-center px-4 pb-14 pt-28 sm:px-6 sm:pb-16 lg:px-8">
        <div className="max-w-4xl">
          <p className="font-mono text-xs font-semibold uppercase text-accent">
            {eyebrow}
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.98] text-foreground sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            {description}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {primaryCta && <PrimaryLink href={primaryCta.href}>{primaryCta.label}</PrimaryLink>}
              {secondaryCta && (
                <SecondaryLink href={secondaryCta.href}>{secondaryCta.label}</SecondaryLink>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="font-mono text-xs font-semibold uppercase text-primary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted">{description}</p>
      ) : null}
    </div>
  );
}

export function ContentSection({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "raised" | "dark";
}) {
  const toneClass =
    tone === "dark"
      ? "bg-foreground text-background"
      : tone === "raised"
        ? "bg-surface"
        : "bg-background";

  return (
    <section className={`border-b border-border/70 ${toneClass}`}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {children}
      </div>
    </section>
  );
}

export function CardGrid({ cards }: { cards: ContentCard[] }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <article
          className="rounded-lg border border-border/70 bg-surface/82 p-6 shadow-[0_18px_60px_rgba(18,25,23,0.05)] backdrop-blur"
          key={card.title}
        >
          <card.icon className="h-6 w-6 text-primary" strokeWidth={1.55} />
          {card.label ? (
            <p className="mt-6 font-mono text-xs font-semibold uppercase text-accent">
              {card.label}
            </p>
          ) : null}
          <h3 className="mt-4 text-xl font-semibold text-foreground">
            {card.title}
          </h3>
          <p className="mt-4 text-sm leading-6 text-muted">{card.description}</p>
        </article>
      ))}
    </div>
  );
}

export function TextColumns({
  items,
}: {
  items: Array<{ title: string; description: string }>;
}) {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <div className="border-t border-border pt-5" key={item.title}>
          <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export function ProjectShowcase() {
  return (
    <div className="mt-10 overflow-hidden rounded-lg border border-border/80 bg-surface shadow-[0_24px_80px_rgba(18,25,23,0.07)]">
      <Image
        alt="AI Knowledge Pack summary and Markdown preview"
        className="h-auto w-full"
        height={760}
        sizes="(min-width: 1024px) 1120px, 100vw"
        src="/knowledge-pack-preview.svg"
        width={1200}
      />
    </div>
  );
}

export function PrimaryLink({
  children,
  href,
  external = false,
}: {
  children: React.ReactNode;
  href: string;
  external?: boolean;
}) {
  const className =
    "inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(0,92,49,0.18)] transition hover:bg-primary-strong sm:w-auto";

  if (external) {
    return (
      <a className={className} href={href} rel="noreferrer" target="_blank">
        <GitBranch size={17} />
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}

export function SecondaryLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <Link
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-foreground/24 bg-background/80 px-6 text-sm font-semibold text-foreground shadow-[0_14px_36px_rgba(18,25,23,0.05)] backdrop-blur transition hover:border-primary sm:w-auto"
      href={href}
    >
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}

export function FlintMarkBadge() {
  return (
    <div className="hidden justify-self-end overflow-hidden rounded-full border border-border/70 bg-white p-2 shadow-[0_18px_60px_rgba(18,25,23,0.08)] lg:block">
      <Image
        alt="Flint Nova mark"
        className="h-28 w-28 scale-[1.68] object-contain"
        height={128}
        priority
        src="/flint-nova-mark.png"
        width={128}
      />
    </div>
  );
}
