import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import {
  CardGrid,
  ContentSection,
  Hero,
  PrimaryLink,
  ProjectShowcase,
  SectionHeader,
  TextColumns,
} from "@/components/flint-nova/marketing";
import {
  audiences,
  githubUrl,
  howItWorks,
  knowledgePackSignals,
  privacyPromises,
  publicUiPath,
  releasesUrl,
  roadmap,
} from "@/lib/flint-nova/site-content";

export const metadata: Metadata = {
  title: "AI Knowledge Pack",
  description:
    "A free, local-first, open-source tool that turns AI chats, prompts, SOPs, workflows and automations into portable Markdown knowledge packs.",
};

export default function KnowledgePackPage() {
  return (
    <SiteShell>
      <Hero
        description="AI Knowledge Pack is a free, local-first, open-source tool that turns AI chats, prompts, SOPs, workflows and automations into portable Markdown knowledge packs."
        eyebrow="First Flint Nova open-source project"
        primaryCta={{ href: publicUiPath, label: "Open Public UI" }}
        secondaryCta={{ href: "#github", label: "View GitHub" }}
        title="Turn AI conversations into portable knowledge."
      />

      <ContentSection>
        <SectionHeader
          eyebrow="What it does"
          title="Knowledge extraction, not chat migration."
          description="The tool does not move conversations from one AI platform to another. It extracts the useful work inside those conversations so it can become portable Markdown knowledge."
        />
        <CardGrid cards={knowledgePackSignals} />
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="How it works"
          title="A simple local workflow."
          description="The MVP keeps the core flow deliberately clear: choose local files, build the pack, review the Markdown, then download the zip."
        />
        <CardGrid cards={howItWorks} />
        <ProjectShowcase />
      </ContentSection>

      <ContentSection>
        <div id="privacy" className="scroll-mt-28">
          <SectionHeader
            eyebrow="Privacy promise"
            title="Local-first and privacy-first by default."
            description="The current release is designed so source files stay on the user's computer. It has no accounts, no tracking, no uploads and no remote AI calls."
          />
          <CardGrid cards={privacyPromises} />
        </div>
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="Who it is for"
          title="Built for teams turning AI work into operations."
        />
        <CardGrid cards={audiences} />
      </ContentSection>

      <ContentSection>
        <div
          id="github"
          className="grid scroll-mt-28 gap-8 rounded-lg border border-border bg-surface p-6 shadow-sm md:grid-cols-[1fr_auto] md:items-center"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-primary">
              GitHub / Download
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-foreground">
              Get the source, read the docs and follow the roadmap.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
              AI Knowledge Pack is open source. The repository includes sample
              data, release notes, privacy docs, issue templates and a
              contributor guide.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <PrimaryLink href={publicUiPath}>Open Public UI</PrimaryLink>
            <PrimaryLink external href={githubUrl}>
              View on GitHub
            </PrimaryLink>
            <a
              className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-background px-5 text-sm font-semibold text-foreground transition hover:border-primary"
              href={releasesUrl}
              rel="noreferrer"
              target="_blank"
            >
              Download latest release
            </a>
          </div>
        </div>
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="Roadmap"
          title="Small releases, clearer output, more local parsers."
        />
        <CardGrid cards={roadmap} />
      </ContentSection>

      <ContentSection>
        <SectionHeader
          eyebrow="Built by Flint Nova"
          title="A first public project from the lab."
          description="AI Knowledge Pack sets the pattern for Flint Nova projects: practical, open-source, local-first and honest about what the software does and does not do."
        />
        <TextColumns
          items={[
            {
              title: "No accounts",
              description:
                "The MVP does not ask users to sign in, create a workspace or connect a third-party provider.",
            },
            {
              title: "No tracking",
              description:
                "The MVP does not include analytics, advertising pixels, cookies or telemetry.",
            },
            {
              title: "No uploads",
              description:
                "Files are read locally by the browser. There is no backend upload service for document processing.",
            },
            {
              title: "Open source",
              description:
                "The project is intended to be inspected, forked and improved by contributors.",
            },
          ]}
        />
      </ContentSection>
    </SiteShell>
  );
}
