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
  companyPillars,
  githubUrl,
  productCards,
  publicUiPath,
  researchCards,
  serviceCards,
  trustSignals,
} from "@/lib/flint-nova/site-content";

export default function Home() {
  return (
    <SiteShell>
      <Hero
        description="Products, professional services and open-source software that help organisations adopt AI with confidence."
        eyebrow="Flint Nova Technologies"
        primaryCta={{ href: "/products", label: "Explore Our Work" }}
        secondaryCta={{ href: "/contact", label: "Talk to Us" }}
        title="Building practical AI systems for modern businesses."
      />

      <ContentSection>
        <SectionHeader
          eyebrow="Company"
          title="AI engineering across products, services and open source."
          description="Flint Nova Technologies builds practical systems for organisations that want AI adoption to be useful, measurable and well-governed."
        />
        <CardGrid cards={companyPillars} />
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="Products"
          title="Flint Journey"
          description="A Career Intelligence Platform for organising career context, documents, decisions and next steps."
        />
        <CardGrid cards={productCards} />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href="/products">View Flint Journey</PrimaryLink>
        </div>
      </ContentSection>

      <ContentSection>
        <SectionHeader
          eyebrow="Services"
          title="AI Readiness Assessment"
          description="Flint Nova helps organisations identify practical AI opportunities, improve workflows and build implementation roadmaps."
        />
        <CardGrid cards={serviceCards} />
        <div className="mt-8">
          <PrimaryLink href="/contact">Book an Assessment</PrimaryLink>
        </div>
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="Open Source"
          title="AI Knowledge Pack"
          description="A local-first, privacy-first, open-source tool that turns AI chats, prompts, SOPs, workflows and automations into portable Markdown knowledge packs."
        />
        <ProjectShowcase />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href={publicUiPath}>Open Public UI</PrimaryLink>
          <PrimaryLink href="/knowledge-pack">Explore AI Knowledge Pack</PrimaryLink>
          <PrimaryLink external href={githubUrl}>
            View GitHub
          </PrimaryLink>
        </div>
      </ContentSection>

      <ContentSection>
        <SectionHeader
          eyebrow="Trust"
          title="Engineered for practical adoption."
          description="The company posture is simple: be useful, be transparent and avoid unnecessary data movement."
        />
        <CardGrid cards={trustSignals} />
      </ContentSection>

      <ContentSection tone="raised">
        <SectionHeader
          eyebrow="Research"
          title="Future research notes"
          description="Short, practical articles on readiness, workflow design and context engineering."
        />
        <CardGrid cards={researchCards} />
      </ContentSection>

      <ContentSection>
        <SectionHeader
          eyebrow="About"
          title="Build practical AI systems that solve real business problems."
          description="Flint Nova avoids broad automation theatre. The work is careful, scoped and designed around the workflows people actually need to improve."
        />
        <TextColumns
          items={[
            {
              title: "Premium without noise",
              description:
                "The design language and delivery model are intentionally calm: fewer claims, clearer systems, more usable output.",
            },
            {
              title: "Company and lab together",
              description:
                "Flint Journey is the product path. Professional services support adoption. Open-source projects make the engineering visible.",
            },
          ]}
        />
      </ContentSection>

      <ContentSection tone="dark">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-background/60">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-background">
              Start with a practical AI conversation.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-background/72">
              Bring a workflow, a product question or an adoption problem.
              Flint Nova will help shape it into a clear next step.
            </p>
          </div>
          <PrimaryLink href="/contact">Talk to Us</PrimaryLink>
        </div>
      </ContentSection>
    </SiteShell>
  );
}
