export type KnowledgeCategory =
  | "businessContext"
  | "sops"
  | "prompts"
  | "workflows"
  | "automations"
  | "decisions"
  | "templates"
  | "archive";

export type SourceDocument = {
  id: string;
  name: string;
  path: string;
  extension: string;
  size: number;
  text: string;
  wordCount: number;
};

export type SkippedFile = {
  name: string;
  path: string;
  size: number;
  reason: string;
};

export type KnowledgeSignal = {
  id: string;
  category: KnowledgeCategory;
  title: string;
  sourcePath: string;
  excerpt: string;
  confidence: number;
};

export type KnowledgePack = {
  createdAt: string;
  documents: SourceDocument[];
  skippedFiles: SkippedFile[];
  sections: Record<KnowledgeCategory, KnowledgeSignal[]>;
  stats: {
    filesScanned: number;
    sourceCount: number;
    skippedCount: number;
    wordCount: number;
    signalCount: number;
    promptsFound: number;
    sopsFound: number;
    automationsFound: number;
    decisionsFound: number;
  };
};

export type KnowledgeCategoryConfig = {
  id: KnowledgeCategory;
  label: string;
  markdownHeading: string;
  emptyState: string;
};
