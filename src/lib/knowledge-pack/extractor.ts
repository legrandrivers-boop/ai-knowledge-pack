import type {
  KnowledgeCategory,
  KnowledgeCategoryConfig,
  KnowledgePack,
  KnowledgeSignal,
  SkippedFile,
  SourceDocument,
} from "./types";

type CategoryRules = KnowledgeCategoryConfig & {
  keywords: RegExp[];
  strongSignals: RegExp[];
};

type TextBlock = {
  heading: string;
  text: string;
  sourcePath: string;
};

export const KNOWLEDGE_CATEGORIES: KnowledgeCategoryConfig[] = [
  {
    id: "businessContext",
    label: "Business Context",
    markdownHeading: "Business Context",
    emptyState: "No clear business context was found in the uploaded files.",
  },
  {
    id: "sops",
    label: "SOPs",
    markdownHeading: "SOPs",
    emptyState: "No SOP-style procedures were found in the uploaded files.",
  },
  {
    id: "prompts",
    label: "Prompt Library",
    markdownHeading: "Prompt Library",
    emptyState: "No reusable prompts were found in the uploaded files.",
  },
  {
    id: "workflows",
    label: "Workflow Register",
    markdownHeading: "Workflow Register",
    emptyState: "No workflow sequences were found in the uploaded files.",
  },
  {
    id: "automations",
    label: "Automation Register",
    markdownHeading: "Automation Register",
    emptyState: "No automation logic was found in the uploaded files.",
  },
  {
    id: "decisions",
    label: "Decision Log",
    markdownHeading: "Decision Log",
    emptyState: "No decision records were found in the uploaded files.",
  },
  {
    id: "templates",
    label: "Templates",
    markdownHeading: "Templates",
    emptyState: "No reusable templates were found in the uploaded files.",
  },
  {
    id: "archive",
    label: "Archive",
    markdownHeading: "Archive",
    emptyState: "No uncategorised archive notes were found in the uploaded files.",
  },
];

const CATEGORY_RULES: CategoryRules[] = [
  {
    ...KNOWLEDGE_CATEGORIES[0],
    keywords: [
      /\b(business|company|organisation|organization|client|customer|audience)\b/i,
      /\b(context|background|mission|positioning|brand|offer|service|product)\b/i,
      /\b(goal|objective|constraint|market|stakeholder|use case)\b/i,
    ],
    strongSignals: [
      /\babout (the )?(business|company|client|project)\b/i,
      /\bbusiness context\b/i,
      /\btarget (customer|audience|market)\b/i,
    ],
  },
  {
    ...KNOWLEDGE_CATEGORIES[1],
    keywords: [
      /\b(sop|standard operating procedure|procedure|runbook|playbook)\b/i,
      /\b(process|checklist|operating cadence|handoff|quality check)\b/i,
      /\b(step|steps|first|second|third|then|finally)\b/i,
    ],
    strongSignals: [
      /\bSOP\b/,
      /\bstandard operating procedure\b/i,
      /^\s*(?:\d+\.|step\s+\d+|-\s+\[[ x]\])\s+/im,
    ],
  },
  {
    ...KNOWLEDGE_CATEGORIES[2],
    keywords: [
      /\b(prompt|system prompt|user prompt|assistant prompt|instruction)\b/i,
      /\b(chatgpt|claude|copilot|llm|model)\b/i,
      /\b(act as|you are|your task|respond with|output format)\b/i,
    ],
    strongSignals: [
      /\bcopy(?: and)? paste\b/i,
      /\byou are an? .{0,80}(assistant|expert|agent|writer|analyst)\b/i,
      /\b(system|developer|user) prompt\b/i,
    ],
  },
  {
    ...KNOWLEDGE_CATEGORIES[3],
    keywords: [
      /\b(workflow|flow|sequence|pipeline|journey|lifecycle)\b/i,
      /\b(trigger|input|output|handoff|stage|status|next step)\b/i,
      /\b(when|then|after|before|if|else)\b/i,
    ],
    strongSignals: [
      /\bworkflow\b/i,
      /\btrigger\b.{0,80}\b(action|output|response)\b/i,
      /\binput\b.{0,80}\boutput\b/i,
    ],
  },
  {
    ...KNOWLEDGE_CATEGORIES[4],
    keywords: [
      /\b(automation|automated|bot|agent|job|cron|schedule)\b/i,
      /\b(zapier|make\.com|integromat|n8n|webhook|api|integration)\b/i,
      /\b(trigger|payload|endpoint|sync|queue|notification)\b/i,
    ],
    strongSignals: [
      /\bautomation\b/i,
      /\bwebhook\b/i,
      /\bcron\b/i,
      /\bwhen .{0,80} then .{0,80}(send|create|update|notify|post)\b/i,
    ],
  },
  {
    ...KNOWLEDGE_CATEGORIES[5],
    keywords: [
      /\b(decision|decided|approve|approved|reject|rejected|choose|chose)\b/i,
      /\b(because|rationale|tradeoff|reason|principle|policy)\b/i,
      /\b(will|won't|cannot|must|should|should not)\b/i,
    ],
    strongSignals: [
      /\bdecision (log|record|made)\b/i,
      /\bwe decided\b/i,
      /\brationale\b/i,
    ],
  },
  {
    ...KNOWLEDGE_CATEGORIES[6],
    keywords: [
      /\b(template|format|outline|brief|script|swipe file)\b/i,
      /\b(fill in|placeholder|example|subject line|copy block)\b/i,
      /(\{\{[^}]+\}\}|\[[A-Z0-9 _-]+\]|<[^>\n]{2,40}>)/,
    ],
    strongSignals: [
      /\btemplate\b/i,
      /\{\{[^}]+\}\}/,
      /\buse this (format|template|outline)\b/i,
    ],
  },
];

const MIN_BLOCK_CHARS = 80;
const MAX_BLOCK_CHARS = 1_600;
const MAX_SIGNALS_PER_CATEGORY = 12;
const MAX_ARCHIVE_SIGNALS = 20;

export function buildKnowledgePack(
  documents: SourceDocument[],
  skippedFiles: SkippedFile[] = [],
  createdAt = new Date(),
): KnowledgePack {
  const sections = emptySections();

  for (const document of documents) {
    const blocks = getTextBlocks(document);

    for (const block of blocks) {
      let matchedCategory = false;

      for (const category of CATEGORY_RULES) {
        const score = scoreBlock(block, category);

        if (score < 1.3) {
          continue;
        }

        matchedCategory = true;
        sections[category.id].push({
          id: signalId(category.id, block.sourcePath, block.text),
          category: category.id,
          title: titleForBlock(block, category.id),
          sourcePath: block.sourcePath,
          excerpt: cleanExcerpt(block.text),
          confidence: Math.min(0.98, 0.42 + score * 0.12),
        });
      }

      if (!matchedCategory && isArchiveWorthy(block.text)) {
        sections.archive.push({
          id: signalId("archive", block.sourcePath, block.text),
          category: "archive",
          title: titleForBlock(block, "archive"),
          sourcePath: block.sourcePath,
          excerpt: cleanExcerpt(block.text),
          confidence: 0.5,
        });
      }
    }
  }

  const dedupedSections = emptySections();
  let signalCount = 0;

  for (const category of KNOWLEDGE_CATEGORIES) {
    const limit =
      category.id === "archive" ? MAX_ARCHIVE_SIGNALS : MAX_SIGNALS_PER_CATEGORY;

    dedupedSections[category.id] = dedupeSignals(sections[category.id])
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, limit);
    signalCount += dedupedSections[category.id].length;
  }

  return {
    createdAt: createdAt.toISOString(),
    documents,
    skippedFiles,
    sections: dedupedSections,
    stats: {
      filesScanned: documents.length + skippedFiles.length,
      sourceCount: documents.length,
      skippedCount: skippedFiles.length,
      wordCount: documents.reduce((total, document) => total + document.wordCount, 0),
      signalCount,
      promptsFound: dedupedSections.prompts.length,
      sopsFound: dedupedSections.sops.length,
      automationsFound: dedupedSections.automations.length,
      decisionsFound: dedupedSections.decisions.length,
    },
  };
}

export function normalizeImportedText(fileName: string, rawText: string) {
  const extension = extensionFor(fileName);
  const normalized = rawText.replace(/\r\n?/g, "\n").trim();

  if (extension === "json") {
    return readableTextFromJson(normalized);
  }

  if (extension === "html" || extension === "htm") {
    return stripHtml(normalized);
  }

  if (extension === "rtf") {
    return stripRtf(normalized);
  }

  return normalized;
}

export function extensionFor(fileName: string) {
  const cleanName = fileName.split("?")[0] ?? fileName;
  const dotIndex = cleanName.lastIndexOf(".");

  if (dotIndex === -1 || dotIndex === cleanName.length - 1) {
    return "";
  }

  return cleanName.slice(dotIndex + 1).toLowerCase();
}

export function countWords(text: string) {
  return text.match(/\b[\w'-]+\b/g)?.length ?? 0;
}

function emptySections() {
  return KNOWLEDGE_CATEGORIES.reduce(
    (sections, category) => {
      sections[category.id] = [];
      return sections;
    },
    {} as Record<KnowledgeCategory, KnowledgeSignal[]>,
  );
}

function getTextBlocks(document: SourceDocument) {
  const text = document.text.replace(/\r\n?/g, "\n").trim();

  if (!text) {
    return [];
  }

  const headingBlocks = blocksFromMarkdownHeadings(text, document.path);
  const paragraphBlocks = text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter((block) => block.length >= MIN_BLOCK_CHARS)
    .map((block) => ({
      heading: firstLine(block),
      sourcePath: document.path,
      text: limitBlock(block),
    }));

  const blocks = headingBlocks.length > 0 ? [...headingBlocks, ...paragraphBlocks] : paragraphBlocks;

  if (blocks.length > 0) {
    return blocks;
  }

  return [
    {
      heading: document.name,
      sourcePath: document.path,
      text: limitBlock(text),
    },
  ];
}

function blocksFromMarkdownHeadings(text: string, sourcePath: string) {
  const headingPattern = /^(#{1,4})\s+(.+)$/gm;
  const matches = [...text.matchAll(headingPattern)];

  return matches
    .map((match, index) => {
      const start = (match.index ?? 0) + match[0].length;
      const end = matches[index + 1]?.index ?? text.length;
      const body = text.slice(start, end).trim();
      const heading = match[2].trim();
      const blockText = [heading, body].filter(Boolean).join("\n\n");

      return {
        heading,
        sourcePath,
        text: limitBlock(blockText),
      };
    })
    .filter((block) => block.text.length >= MIN_BLOCK_CHARS);
}

function scoreBlock(block: TextBlock, category: CategoryRules) {
  const text = `${block.heading}\n${block.text}`;
  let score = 0;

  for (const keyword of category.keywords) {
    if (keyword.test(text)) {
      score += 0.55;
    }
  }

  for (const signal of category.strongSignals) {
    if (signal.test(text)) {
      score += 1;
    }
  }

  if (/^\s*(?:[-*]|\d+\.)\s+/m.test(block.text)) {
    score += category.id === "sops" || category.id === "workflows" ? 0.5 : 0.15;
  }

  if (/```[\s\S]*?```/.test(block.text)) {
    score += category.id === "prompts" || category.id === "templates" ? 0.55 : 0.1;
  }

  if (block.text.length > 240 && block.text.length < MAX_BLOCK_CHARS) {
    score += 0.2;
  }

  return score;
}

function titleForBlock(block: TextBlock, category: KnowledgeCategory) {
  const heading = stripMarkdown(block.heading);

  if (heading.length > 8 && heading.length < 90) {
    return sentenceCase(heading);
  }

  const text = stripMarkdown(firstLine(block.text));

  if (category === "prompts" && /\byou are\b/i.test(text)) {
    return "Reusable AI prompt";
  }

  if (category === "templates" && /\{\{[^}]+\}\}/.test(block.text)) {
    return "Reusable fill-in template";
  }

  if (category === "archive") {
    return "Archived source note";
  }

  return sentenceCase(text.slice(0, 78)) || "Extracted knowledge";
}

function isArchiveWorthy(text: string) {
  const wordCount = countWords(text);

  if (wordCount < 12) {
    return false;
  }

  return /[.!?]\s|^\s*(?:[-*]|\d+\.)\s+/m.test(text);
}

function cleanExcerpt(text: string) {
  return stripMarkdown(text)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_BLOCK_CHARS);
}

function stripMarkdown(text: string) {
  return text
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

function dedupeSignals(signals: KnowledgeSignal[]) {
  const seen = new Set<string>();

  return signals.filter((signal) => {
    const key = signal.excerpt
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .slice(0, 220);

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

function readableTextFromJson(text: string) {
  try {
    const parsed = JSON.parse(text) as unknown;
    const strings: string[] = [];
    collectJsonStrings(parsed, strings);
    return strings.join("\n\n").trim() || text;
  } catch {
    return text;
  }
}

function collectJsonStrings(value: unknown, strings: string[], parentKey = "") {
  if (typeof value === "string") {
    if (shouldKeepJsonString(parentKey, value)) {
      strings.push(value.trim());
    }
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectJsonStrings(item, strings, parentKey);
    }
    return;
  }

  if (!value || typeof value !== "object") {
    return;
  }

  for (const [key, child] of Object.entries(value)) {
    collectJsonStrings(child, strings, key.toLowerCase());
  }
}

function shouldKeepJsonString(parentKey: string, value: string) {
  const trimmed = value.trim();

  if (trimmed.length < 24) {
    return false;
  }

  if (/^(http|urn|uuid|msg_|chatcmpl_|[a-f0-9-]{24,})/i.test(trimmed)) {
    return false;
  }

  if (
    [
      "text",
      "content",
      "message",
      "prompt",
      "title",
      "summary",
      "description",
      "instructions",
      "name",
      "value",
      "parts",
    ].includes(parentKey)
  ) {
    return true;
  }

  return /[.!?]\s|^\s*[-*]\s+|^\s*\d+\.\s+/m.test(trimmed);
}

function stripHtml(text: string) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6]|section|article)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function stripRtf(text: string) {
  return text
    .replace(/\\par[d]?/g, "\n")
    .replace(/\\'[0-9a-f]{2}/gi, "")
    .replace(/\\[a-z]+\d* ?/gi, "")
    .replace(/[{}]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function limitBlock(text: string) {
  const trimmed = text.trim();

  if (trimmed.length <= MAX_BLOCK_CHARS) {
    return trimmed;
  }

  return `${trimmed.slice(0, MAX_BLOCK_CHARS - 1).trim()}...`;
}

function firstLine(text: string) {
  return text.split("\n").find((line) => line.trim().length > 0)?.trim() ?? "";
}

function sentenceCase(text: string) {
  const trimmed = text.replace(/\s+/g, " ").trim();

  if (!trimmed) {
    return "";
  }

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function signalId(category: KnowledgeCategory, sourcePath: string, text: string) {
  const hash = simpleHash(`${category}:${sourcePath}:${text.slice(0, 500)}`);
  return `${category}-${hash}`;
}

function simpleHash(value: string) {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash).toString(36);
}
