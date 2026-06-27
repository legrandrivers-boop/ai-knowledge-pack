import { KNOWLEDGE_CATEGORIES } from "./extractor";
import type { KnowledgeCategoryConfig } from "./types";
import type { KnowledgePack, KnowledgeSignal } from "./types";

export type MarkdownExportFile = {
  path: string;
  content: string;
};

export function renderKnowledgePackMarkdown(pack: KnowledgePack) {
  const lines = [
    "# AI Knowledge Pack",
    "",
    "Use this Markdown as portable operating context in Claude, ChatGPT, Copilot, Obsidian, Notion, or another knowledge system.",
    "",
    ...renderKnowledgePackSummaryMarkdown(pack).trim().split("\n"),
    "",
    "## Operating Brief",
    "",
    "This pack captures reusable context, procedures, prompts, workflows, automations, decisions, templates, and archive notes extracted from the uploaded source material. Treat quoted excerpts as source-backed material and refine anything marked by low source coverage before relying on it operationally.",
    "",
  ];

  for (const category of KNOWLEDGE_CATEGORIES) {
    lines.push(...renderCategoryMarkdown(pack, category).trim().split("\n"), "");
  }

  if (pack.skippedFiles.length > 0) {
    lines.push("## Files Not Analysed", "");

    for (const file of pack.skippedFiles) {
      lines.push(`- ${file.path || file.name}: ${file.reason}`);
    }

    lines.push("");
  }

  return `${lines.join("\n").replace(/\n{4,}/g, "\n\n\n").trim()}\n`;
}

export function renderKnowledgePackSummaryMarkdown(pack: KnowledgePack) {
  const createdDate = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(pack.createdAt));

  return [
    "## Summary",
    "",
    `Generated locally on ${createdDate}.`,
    "",
    `- Files scanned: ${pack.stats.filesScanned.toLocaleString("en")}`,
    `- Readable files: ${pack.stats.sourceCount.toLocaleString("en")}`,
    `- Skipped files: ${pack.stats.skippedCount.toLocaleString("en")}`,
    `- Approximate source words: ${pack.stats.wordCount.toLocaleString("en")}`,
    `- Extracted knowledge items: ${pack.stats.signalCount.toLocaleString("en")}`,
    `- Prompts found: ${pack.stats.promptsFound.toLocaleString("en")}`,
    `- SOPs found: ${pack.stats.sopsFound.toLocaleString("en")}`,
    `- Automations found: ${pack.stats.automationsFound.toLocaleString("en")}`,
    `- Decisions found: ${pack.stats.decisionsFound.toLocaleString("en")}`,
    "",
  ].join("\n");
}

export function renderCategoryMarkdown(
  pack: KnowledgePack,
  category: KnowledgeCategoryConfig,
) {
  const lines = [`## ${category.markdownHeading}`, ""];
  const signals = pack.sections[category.id];

  if (signals.length === 0) {
    lines.push(category.emptyState, "");
    return `${lines.join("\n").trim()}\n`;
  }

  for (const signal of signals) {
    lines.push(...signalMarkdown(signal), "");
  }

  return `${lines.join("\n").trim()}\n`;
}

export function renderSourceInventoryMarkdown(pack: KnowledgePack) {
  const lines = [
    "## Source Inventory",
    "",
    `- Files scanned: ${pack.stats.filesScanned.toLocaleString("en")}`,
    `- Readable files: ${pack.stats.sourceCount.toLocaleString("en")}`,
    `- Skipped files: ${pack.stats.skippedCount.toLocaleString("en")}`,
    "",
    ...sourceList(pack),
  ];

  if (pack.skippedFiles.length > 0) {
    lines.push("", "## Files Not Analysed", "");

    for (const file of pack.skippedFiles) {
      lines.push(`- ${file.path || file.name}: ${file.reason}`);
    }
  }

  return `${lines.join("\n").trim()}\n`;
}

export function createKnowledgePackMarkdownFiles(pack: KnowledgePack) {
  const files: MarkdownExportFile[] = [
    {
      path: "README - Start Here.md",
      content: renderZipReadmeMarkdown(pack),
    },
    {
      path: "AI Knowledge Pack.md",
      content: renderKnowledgePackMarkdown(pack),
    },
    {
      path: "00 Summary.md",
      content: renderKnowledgePackSummaryMarkdown(pack),
    },
    {
      path: "09 Source Inventory.md",
      content: renderSourceInventoryMarkdown(pack),
    },
  ];

  KNOWLEDGE_CATEGORIES.forEach((category, index) => {
    files.splice(index + 3, 0, {
      path: `${String(index + 1).padStart(2, "0")} ${category.markdownHeading}.md`,
      content: renderCategoryMarkdown(pack, category),
    });
  });

  return files;
}

function renderZipReadmeMarkdown(pack: KnowledgePack) {
  return [
    "# AI Knowledge Pack Export",
    "",
    "This zip was generated locally in your browser.",
    "",
    "## What This Is",
    "",
    "This is a portable Markdown knowledge pack. It extracts useful context, SOPs, prompts, workflows, automations, decisions, templates, and archive notes from your source files.",
    "",
    "It is not a chat migration export. It does not recreate full chat history inside another AI platform.",
    "",
    "## Files In This Zip",
    "",
    "- `AI Knowledge Pack.md` - the complete pack in one file",
    "- `00 Summary.md` - scan counts and extraction summary",
    "- `01 Business Context.md` through `08 Archive.md` - category files",
    "- `09 Source Inventory.md` - scanned files and skipped files",
    "",
    "## Review Notes",
    "",
    "Each extracted item includes its source file and confidence. Items marked `Review recommended` should be checked before relying on them.",
    "",
    `Files scanned: ${pack.stats.filesScanned.toLocaleString("en")}`,
    `Extracted knowledge items: ${pack.stats.signalCount.toLocaleString("en")}`,
    "",
  ].join("\n");
}

function sourceList(pack: KnowledgePack) {
  if (pack.documents.length === 0) {
    return ["No source files were analysed."];
  }

  return pack.documents.map(
    (document) =>
      `- ${document.path || document.name} (${document.wordCount.toLocaleString("en")} words)`,
  );
}

function signalMarkdown(signal: KnowledgeSignal) {
  const confidence = Math.round(signal.confidence * 100);
  const reviewNote = reviewRecommendation(signal);

  return [
    `### ${escapeMarkdownHeading(signal.title)}`,
    "",
    `Source: ${signal.sourcePath}`,
    `Confidence: ${confidence}%`,
    `Review: ${reviewNote}`,
    "",
    "```text",
    signal.excerpt.trim(),
    "```",
  ];
}

function escapeMarkdownHeading(value: string) {
  return value.replace(/#/g, "").trim() || "Extracted knowledge";
}

function reviewRecommendation(signal: KnowledgeSignal) {
  if (signal.category === "archive") {
    return "Recommended - archive items may need manual sorting.";
  }

  if (signal.confidence < 0.7) {
    return "Recommended - low confidence.";
  }

  return "Optional.";
}
