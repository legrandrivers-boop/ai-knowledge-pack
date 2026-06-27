import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import {
  CardGrid,
  ContentSection,
  PageIntro,
  SectionHeader,
  TextColumns,
} from "@/components/flint-nova/marketing";
import { labPrinciples } from "@/lib/flint-nova/site-content";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Flint Nova Labs work across practical AI tools, open-source foundations and plain-language research.",
};

export default function LabsPage() {
  return (
    <SiteShell>
      <PageIntro
        description="Flint Nova Labs is the research and open-source side of the company, focused on small systems that can be inspected and reused."
        eyebrow="Labs"
        title="Experiments that support practical AI engineering."
      />

      <ContentSection>
        <SectionHeader
          title="The lab focuses on what teams can actually use."
          description="Every lab project starts from a workflow problem: trapped knowledge, unclear handoffs, weak review loops or tools that force teams into one platform."
        />
        <CardGrid cards={labPrinciples} />
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="Current tracks"
          title="What Flint Nova is exploring now."
        />
        <TextColumns
          items={[
            {
              title: "Portable AI knowledge",
              description:
                "How teams can extract useful context from AI work without migrating full chat history between platforms.",
            },
            {
              title: "Local-first tooling",
              description:
                "Interfaces that process files on the user's computer by default and avoid unnecessary accounts, storage and tracking.",
            },
            {
              title: "Operational prompts and SOPs",
              description:
                "Ways to make prompts, procedures, decisions and automations easier to review and reuse.",
            },
            {
              title: "Trustworthy open-source releases",
              description:
                "Documentation, privacy promises and contribution paths that help non-technical users understand what software does.",
            },
          ]}
        />
      </ContentSection>
    </SiteShell>
  );
}
