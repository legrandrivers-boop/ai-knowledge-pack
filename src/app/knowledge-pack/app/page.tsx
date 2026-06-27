import type { Metadata } from "next";
import { SiteShell } from "@/components/flint-nova/site-shell";
import { KnowledgePackBuilder } from "@/components/knowledge-pack/knowledge-pack-builder";

export const metadata: Metadata = {
  title: "AI Knowledge Pack App",
  description:
    "Use the local-first AI Knowledge Pack interface to scan files, preview extracted knowledge and export Markdown.",
};

export default function KnowledgePackAppPage() {
  return (
    <SiteShell>
      <KnowledgePackBuilder />
    </SiteShell>
  );
}
