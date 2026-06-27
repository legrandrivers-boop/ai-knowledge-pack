import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import {
  CardGrid,
  ContentSection,
  PageIntro,
  SectionHeader,
  TextColumns,
} from "@/components/flint-nova/marketing";
import { researchCards } from "@/lib/flint-nova/site-content";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Plain-language research from Flint Nova on AI-native operations, local-first tools and portable knowledge.",
};

export default function ResearchPage() {
  return (
    <SiteShell>
      <PageIntro
        description="Flint Nova research is written for organisations that need practical AI decisions, not hype."
        eyebrow="Research"
        title="Research for confident AI adoption."
      />

      <ContentSection>
        <SectionHeader
          title="Latest research"
          description="Initial articles are planned around readiness, context engineering and local-first patterns."
        />
        <CardGrid cards={researchCards} />
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          title="Research themes"
          description="The research side supports product and services work by explaining the tradeoffs behind practical AI implementation."
        />
        <TextColumns
          items={[
            {
              title: "Portable knowledge",
              description:
                "How teams can avoid losing useful AI work inside chat histories, one-off prompts and private documents.",
            },
            {
              title: "Privacy-first defaults",
              description:
                "How local-first software can reduce trust burden by avoiding unnecessary accounts, storage and tracking.",
            },
            {
              title: "Human review loops",
              description:
                "How confidence markers, source references and review notes make extracted AI work safer to reuse.",
            },
            {
              title: "Open-source release practice",
              description:
                "How small projects can communicate what they do, what they do not do, and where contributors can help.",
            },
          ]}
        />
      </ContentSection>

      <ContentSection>
        <SectionHeader
          eyebrow="Publishing note"
          title="Research will follow the projects."
          description="The first public research notes should be tied to AI Knowledge Pack: local-first architecture, knowledge extraction and why chat migration is the wrong frame for this problem."
        />
      </ContentSection>
    </SiteShell>
  );
}
