import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import {
  CardGrid,
  ContentSection,
  PageIntro,
  PrimaryLink,
  SectionHeader,
  TextColumns,
} from "@/components/flint-nova/marketing";
import { serviceCards } from "@/lib/flint-nova/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI readiness assessments, workflow reviews and context engineering consulting from Flint Nova.",
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageIntro
        description="Flint Nova helps organisations identify practical AI opportunities, improve workflows and build implementation roadmaps."
        eyebrow="Services"
        title="Professional services for practical AI adoption."
      />

      <ContentSection>
        <SectionHeader
          eyebrow="What we offer"
          title="Assess readiness, review workflows and engineer context."
          description="Services are scoped around business use, operational fit and implementation clarity."
        />
        <CardGrid cards={serviceCards} />
        <div className="mt-8">
          <PrimaryLink href="/contact">Book an Assessment</PrimaryLink>
        </div>
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="Engagement approach"
          title="Clear recommendations before implementation."
        />
        <TextColumns
          items={[
            {
              title: "Find realistic AI opportunities",
              description:
                "Separate useful workflow improvements from vague automation ideas and vendor-driven pressure.",
            },
            {
              title: "Improve current workflows",
              description:
                "Map the existing work, identify friction and decide where AI can support people without hiding responsibility.",
            },
            {
              title: "Build implementation roadmaps",
              description:
                "Translate opportunities into sequence, scope, risks, review points and measurable outcomes.",
            },
            {
              title: "Engineer reusable context",
              description:
                "Create the prompts, knowledge packs, source references and operating patterns that make AI systems more reliable.",
            },
          ]}
        />
      </ContentSection>
    </SiteShell>
  );
}
