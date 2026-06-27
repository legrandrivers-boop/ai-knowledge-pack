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
import { productCards } from "@/lib/flint-nova/site-content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Flint Nova products, starting with Flint Journey, a Career Intelligence Platform.",
};

export default function ProductsPage() {
  return (
    <SiteShell>
      <PageIntro
        description="Flint Nova products are built around practical workflows, clear context and measurable progress."
        eyebrow="Products"
        title="Practical AI products for modern business work."
      />

      <ContentSection>
        <div id="flint-journey" className="scroll-mt-28">
          <SectionHeader
            eyebrow="Featured product"
            title="Flint Journey"
            description="A Career Intelligence Platform for organising professional context, documents, decisions and next steps."
          />
          <CardGrid cards={productCards} />
          <div className="mt-8">
            <PrimaryLink href="/contact">Talk to Us</PrimaryLink>
          </div>
        </div>
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader title="How products are built at Flint Nova." />
        <TextColumns
          items={[
            {
              title: "Workflow first",
              description:
                "Products start with a real workflow, not a broad claim about AI transformation.",
            },
            {
              title: "Context-aware",
              description:
                "The systems are designed to preserve useful context, reduce repeated explanation and support better decisions.",
            },
            {
              title: "Measured adoption",
              description:
                "The goal is confident use inside an organisation, with clear boundaries and practical operating patterns.",
            },
            {
              title: "No unnecessary complexity",
              description:
                "Interfaces should feel calm, precise and understandable to the people responsible for the work.",
            },
          ]}
        />
      </ContentSection>
    </SiteShell>
  );
}
