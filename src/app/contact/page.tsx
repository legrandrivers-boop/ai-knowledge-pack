import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import {
  CardGrid,
  ContentSection,
  PageIntro,
  SectionHeader,
  TextColumns,
} from "@/components/flint-nova/marketing";
import {
  contactEmail,
  contactHref,
  contactOptions,
} from "@/lib/flint-nova/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Flint Nova about AI readiness, workflow reviews, context engineering or open-source collaboration.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <PageIntro
        description="Talk to Flint Nova about AI readiness, workflow reviews, context engineering or open-source collaboration."
        eyebrow="Contact"
        title="Start with a practical conversation."
      />

      <ContentSection>
        <SectionHeader
          title="How to reach Flint Nova"
          description="The site does not include a contact form or tracking. Use email or the public open-source channels."
        />
        <CardGrid cards={contactOptions} />
        <div className="mt-8 rounded-lg border border-border bg-surface p-6 shadow-sm">
          <p className="text-sm font-semibold text-foreground">Email</p>
          <a
            className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong sm:w-auto"
            href={contactHref}
          >
            {contactEmail}
          </a>
        </div>
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader title="Useful context for a first conversation." />
        <TextColumns
          items={[
            {
              title: "What workflow are you trying to improve?",
              description:
                "A concrete workflow is more useful than a broad request to add AI somewhere.",
            },
            {
              title: "What sensitive information is involved?",
              description:
                "Privacy, data access and review boundaries shape the engineering approach from the start.",
            },
            {
              title: "What would confidence look like?",
              description:
                "Good implementation roadmaps define what people need to trust before adopting a new AI-supported process.",
            },
            {
              title: "What already exists?",
              description:
                "Bring current SOPs, prompts, knowledge bases, tooling constraints and examples of repeated work.",
            },
          ]}
        />
      </ContentSection>
    </SiteShell>
  );
}
