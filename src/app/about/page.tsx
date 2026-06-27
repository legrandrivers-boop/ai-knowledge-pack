import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import {
  ContentSection,
  PageIntro,
  SectionHeader,
  TextColumns,
} from "@/components/flint-nova/marketing";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Flint Nova Technologies, an AI engineering company building products, services and open-source software.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageIntro
        description="Flint Nova Technologies builds practical AI systems for modern businesses through products, professional services and open-source software."
        eyebrow="About"
        title="An AI engineering company for useful systems."
      />

      <ContentSection>
        <SectionHeader
          title="The philosophy is simple: solve real business problems."
          description="Flint Nova avoids broad AI claims. The work starts with concrete workflows, clear context and implementation paths people can operate."
        />
        <TextColumns
          items={[
            {
              title: "For organisations",
              description:
                "Products and services should help teams adopt AI with confidence, not add another unclear system to manage.",
            },
            {
              title: "For developers",
              description:
                "The code should be small, typed, documented and easy to run locally without cloud services.",
            },
            {
              title: "For privacy-conscious work",
              description:
                "The default posture is local-first, no tracking and no unnecessary data collection.",
            },
            {
              title: "For the wider ecosystem",
              description:
                "Open-source projects and research notes make selected parts of the engineering practice visible.",
            },
          ]}
        />
      </ContentSection>
    </SiteShell>
  );
}
