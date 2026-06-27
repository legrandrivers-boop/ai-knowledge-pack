import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import {
  ContentSection,
  PageIntro,
  PrimaryLink,
  ProjectShowcase,
  SectionHeader,
  TextColumns,
} from "@/components/flint-nova/marketing";
import { githubUrl, publicUiPath } from "@/lib/flint-nova/site-content";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Open-source software from Flint Nova, starting with AI Knowledge Pack.",
};

export default function OpenSourcePage() {
  return (
    <SiteShell>
      <PageIntro
        description="Open-source work is one part of Flint Nova Technologies: a way to make practical engineering visible, inspectable and reusable."
        eyebrow="Open Source"
        title="Open-source tools from the Flint Nova lab."
      />

      <ContentSection>
        <SectionHeader
          eyebrow="First public project"
          title="AI Knowledge Pack"
          description="A free, local-first, open-source tool that turns AI chats, prompts, SOPs, workflows and automations into portable Markdown knowledge packs."
        />
        <ProjectShowcase />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href={publicUiPath}>Open Public UI</PrimaryLink>
          <PrimaryLink href="/knowledge-pack">Read the project page</PrimaryLink>
          <PrimaryLink external href={githubUrl}>
            View GitHub
          </PrimaryLink>
        </div>
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          title="Open-source boundaries for v0.1.0."
          description="The first release is intentionally local-first, simple to run and honest about what it does not do."
        />
        <TextColumns
          items={[
            {
              title: "Local-first by default",
              description:
                "The first project has no accounts, tracking, uploads, analytics, payments, database or backend document processing.",
            },
            {
              title: "Knowledge extraction, not migration",
              description:
                "The goal is to extract reusable Markdown knowledge, not recreate chat history inside another AI platform.",
            },
            {
              title: "Small enough to inspect",
              description:
                "The codebase is intentionally compact so contributors can understand the product surface before changing it.",
            },
            {
              title: "Contributor-ready",
              description:
                "The repository includes sample data, issue templates, release notes, legal docs and future issue drafts.",
            },
          ]}
        />
      </ContentSection>
    </SiteShell>
  );
}
