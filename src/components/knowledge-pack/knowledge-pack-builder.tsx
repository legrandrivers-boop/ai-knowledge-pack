"use client";

import {
  AlertCircle,
  Archive,
  BarChart3,
  CheckCircle2,
  Download,
  FileText,
  FolderOpen,
  Info,
  Loader2,
  PackageCheck,
  Plus,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";
import type { ChangeEvent, DragEvent, ElementType, KeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  buildKnowledgePack,
  createKnowledgePackMarkdownFiles,
  createMarkdownZip,
  countWords,
  extensionFor,
  KNOWLEDGE_CATEGORIES,
  normalizeImportedText,
  renderCategoryMarkdown,
  renderKnowledgePackMarkdown,
  renderKnowledgePackSummaryMarkdown,
} from "@/lib/knowledge-pack";
import type {
  KnowledgeCategory,
  KnowledgePack,
  SkippedFile,
  SourceDocument,
} from "@/lib/knowledge-pack";

type QueuedFile = {
  file: File;
  path: string;
};

type ReadResult =
  | {
      document: SourceDocument;
      skipped?: never;
    }
  | {
      document?: never;
      skipped: SkippedFile;
    };

type BrowserFileSystemEntry = {
  fullPath?: string;
  isDirectory: boolean;
  isFile: boolean;
  name: string;
};

type BrowserFileSystemFileEntry = BrowserFileSystemEntry & {
  file: (
    successCallback: (file: File) => void,
    errorCallback?: (error: DOMException) => void,
  ) => void;
};

type BrowserFileSystemDirectoryEntry = BrowserFileSystemEntry & {
  createReader: () => {
    readEntries: (
      successCallback: (entries: BrowserFileSystemEntry[]) => void,
      errorCallback?: (error: DOMException) => void,
    ) => void;
  };
};

type EntryCapableDataTransferItem = DataTransferItem & {
  webkitGetAsEntry?: () => BrowserFileSystemEntry | null;
};

type PreviewTarget = "summary" | "full" | KnowledgeCategory;

const KNOWN_BINARY_EXTENSIONS = new Set([
  "avi",
  "bmp",
  "doc",
  "docx",
  "gif",
  "heic",
  "jpeg",
  "jpg",
  "key",
  "mov",
  "mp3",
  "mp4",
  "numbers",
  "pages",
  "pdf",
  "png",
  "ppt",
  "pptx",
  "webp",
  "xls",
  "xlsx",
  "zip",
]);

export function KnowledgePackBuilder() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const [queuedFiles, setQueuedFiles] = useState<QueuedFile[]>([]);
  const [documents, setDocuments] = useState<SourceDocument[]>([]);
  const [skippedFiles, setSkippedFiles] = useState<SkippedFile[]>([]);
  const [pack, setPack] = useState<KnowledgePack | null>(null);
  const [markdown, setMarkdown] = useState("");
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget>("summary");
  const [isDragging, setIsDragging] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [isBuilding, setIsBuilding] = useState(false);
  const [status, setStatus] = useState("No files selected");

  useEffect(() => {
    const folderInput = folderInputRef.current;

    if (!folderInput) {
      return;
    }

    folderInput.setAttribute("webkitdirectory", "");
    folderInput.setAttribute("directory", "");
  }, []);

  const categoryCounts = useMemo(() => {
    if (!pack) {
      return [];
    }

    return KNOWLEDGE_CATEGORIES.map((category) => ({
      ...category,
      count: pack.sections[category.id].length,
    }));
  }, [pack]);

  const previewMarkdown = useMemo(() => {
    if (!pack) {
      return "";
    }

    if (previewTarget === "summary") {
      return renderKnowledgePackSummaryMarkdown(pack);
    }

    if (previewTarget === "full") {
      return markdown;
    }

    const category = KNOWLEDGE_CATEGORIES.find(
      (entry) => entry.id === previewTarget,
    );

    return category ? renderCategoryMarkdown(pack, category) : markdown;
  }, [markdown, pack, previewTarget]);

  async function handleIncomingFiles(incomingFiles: QueuedFile[]) {
    if (incomingFiles.length === 0) {
      return;
    }

    setIsReading(true);
    setPack(null);
    setMarkdown("");
    setPreviewTarget("summary");
    setStatus("Reading files locally");

    const nextQueue = mergeQueuedFiles(queuedFiles, incomingFiles);
    setQueuedFiles(nextQueue);

    try {
      const results = await Promise.all(nextQueue.map(readQueuedFile));
      const nextDocuments = results
        .map((result) => result.document)
        .filter((document): document is SourceDocument => Boolean(document));
      const nextSkippedFiles = results
        .map((result) => result.skipped)
        .filter((file): file is SkippedFile => Boolean(file));

      setDocuments(nextDocuments);
      setSkippedFiles(nextSkippedFiles);
      if (nextDocuments.length === 0) {
        setStatus("No readable files found");
      } else {
        setStatus(
          `${nextDocuments.length} readable file${
            nextDocuments.length === 1 ? "" : "s"
          } ready`,
        );
      }
    } finally {
      setIsReading(false);
    }
  }

  function handleFileInput(event: ChangeEvent<HTMLInputElement>) {
    const files = queuedFilesFromFileList(event.currentTarget.files);
    void handleIncomingFiles(files);
    event.currentTarget.value = "";
  }

  function handleDropZoneKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    fileInputRef.current?.click();
  }

  async function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const files = await queuedFilesFromDataTransfer(event.dataTransfer);
    void handleIncomingFiles(files);
  }

  function buildPack() {
    setIsBuilding(true);
    setStatus("Building Knowledge Pack");

    window.setTimeout(() => {
      const nextPack = buildKnowledgePack(documents, skippedFiles);
      const nextMarkdown = renderKnowledgePackMarkdown(nextPack);
      setPack(nextPack);
      setMarkdown(nextMarkdown);
      setPreviewTarget("summary");
      setStatus("Knowledge Pack ready");
      setIsBuilding(false);
    }, 30);
  }

  function clearFiles() {
    setQueuedFiles([]);
    setDocuments([]);
    setSkippedFiles([]);
    setPack(null);
    setMarkdown("");
    setPreviewTarget("summary");
    setStatus("No files selected");
  }

  function exportMarkdownZip() {
    if (!pack) {
      return;
    }

    const blob = createMarkdownZip(createKnowledgePackMarkdownFiles(pack));
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `ai-knowledge-pack-${new Date()
      .toISOString()
      .slice(0, 10)}.zip`;
    anchor.click();
    window.URL.revokeObjectURL(url);
  }

  const canBuild = documents.length > 0 && !isReading && !isBuilding;
  const canExport = Boolean(pack) && !isBuilding;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
            AI Knowledge Pack
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            Turn AI chats, prompts, SOPs, and workflow notes into a Markdown
            knowledge pack. This extracts reusable knowledge; it does not move
            chat history between AI platforms.
          </p>
        </div>
      </header>

      <main className="grid flex-1 gap-4 py-5 lg:grid-cols-3">
        <section className="flex min-h-[560px] flex-col rounded-lg border border-border bg-surface p-4 shadow-sm">
          <StepHeader
            icon={UploadCloud}
            label="Step 1"
            title="Drop files"
          />

          <div className="mt-4 rounded-md border border-primary/25 bg-primary/8 p-3">
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-sm leading-6 text-muted">
                Files stay in this browser. There are no uploads, accounts,
                tracking scripts, analytics, databases, or cloud storage.
              </p>
            </div>
          </div>

          <div
            className={`mt-4 flex min-h-48 flex-1 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-5 text-center transition ${
              isDragging
                ? "border-primary bg-primary/8"
                : "border-border bg-background hover:border-primary"
            }`}
            aria-label="Choose files to scan locally"
            onClick={() => fileInputRef.current?.click()}
            onDragEnter={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(event) => {
              event.preventDefault();
              setIsDragging(false);
            }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
            onKeyDown={handleDropZoneKeyDown}
            role="button"
            tabIndex={0}
          >
            <Archive className="h-12 w-12 text-primary" strokeWidth={1.8} />
            <p className="mt-4 text-lg font-semibold text-foreground">
              Drop files or folders
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              Use exported AI chats, prompt notes, SOPs, workflow docs, or any
              readable text files.
            </p>
          </div>

          <input
            className="hidden"
            multiple
            onChange={handleFileInput}
            ref={fileInputRef}
            type="file"
          />
          <input
            className="hidden"
            multiple
            onChange={handleFileInput}
            ref={folderInputRef}
            type="file"
          />

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-surface-raised px-3 text-sm font-semibold text-foreground transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-55"
              disabled={isReading}
              onClick={() => fileInputRef.current?.click()}
              type="button"
            >
              <Plus size={17} />
              Files
            </button>
            <button
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-surface-raised px-3 text-sm font-semibold text-foreground transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-55"
              disabled={isReading}
              onClick={() => folderInputRef.current?.click()}
              type="button"
            >
              <FolderOpen size={17} />
              Folder
            </button>
          </div>

          <div
            className="mt-4 flex items-center justify-between gap-3 rounded-md border border-border bg-background px-3 py-2 text-sm"
            role="status"
          >
            <span className="truncate text-muted">{status}</span>
            {queuedFiles.length > 0 ? (
              <button
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted transition hover:bg-surface-raised hover:text-foreground"
                aria-label="Clear selected files"
                onClick={clearFiles}
                title="Clear files"
                type="button"
              >
                <X size={16} />
              </button>
            ) : null}
          </div>

          <FileList documents={documents} skippedFiles={skippedFiles} />
        </section>

        <section className="flex min-h-[560px] flex-col rounded-lg border border-border bg-surface p-4 shadow-sm">
          <StepHeader
            icon={PackageCheck}
            label="Step 2"
            title="Build Knowledge Pack"
          />

          <button
            className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary-strong disabled:cursor-not-allowed disabled:bg-muted"
            disabled={!canBuild}
            onClick={buildPack}
            type="button"
          >
            {isBuilding ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <PackageCheck size={18} />
            )}
            Build Knowledge Pack
          </button>

          {!canBuild && !isReading && documents.length === 0 ? (
            <div className="mt-4 flex items-start gap-2 rounded-md border border-border bg-background p-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <p className="text-sm leading-6 text-muted">
                Add at least one readable text file before building. Unsupported
                files are listed in Step 1.
              </p>
            </div>
          ) : null}

          <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <Metric
              label="Files scanned"
              value={documents.length + skippedFiles.length}
            />
            <Metric
              label="Source words"
              value={documents
                .reduce((total, document) => total + document.wordCount, 0)
                .toLocaleString("en")}
            />
            <Metric
              label="Skipped files"
              tone={skippedFiles.length > 0 ? "warning" : "default"}
              value={skippedFiles.length}
            />
          </div>

          <div className="mt-4 flex-1 rounded-lg border border-border bg-background p-3">
            {pack ? (
              <div className="space-y-4">
                <SuccessNotice pack={pack} />
                <SummaryScreen pack={pack} />
                <div className="grid gap-2">
                  {categoryCounts.map((category) => (
                    <div
                      className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface px-3 py-2"
                      key={category.id}
                    >
                      <span className="text-sm font-medium text-foreground">
                        {category.label}
                      </span>
                      <span className="font-mono text-sm text-primary">
                        {category.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
                <FileText className="h-10 w-10 text-muted" strokeWidth={1.7} />
                <p className="mt-3 text-sm font-semibold text-foreground">
                  Nothing built yet
                </p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
                  After files are scanned, build a Knowledge Pack to see the
                  summary and categories here.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="flex min-h-[560px] flex-col rounded-lg border border-border bg-surface p-4 shadow-sm">
          <StepHeader icon={Download} label="Step 3" title="Download" />

          <button
            className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:bg-muted"
            disabled={!canExport}
            onClick={exportMarkdownZip}
            type="button"
          >
            <Download size={18} />
            Export Markdown ZIP
          </button>

          <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-lg border border-border bg-background">
            {pack ? (
              <>
                <PreviewTabs
                  activeTarget={previewTarget}
                  onChange={setPreviewTarget}
                />
                <textarea
                  className="min-h-96 flex-1 resize-none rounded-b-lg bg-transparent p-4 font-mono text-xs leading-5 text-foreground outline-none"
                  aria-label="Markdown preview"
                  readOnly
                  value={previewMarkdown}
                />
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <Download className="h-10 w-10 text-muted" strokeWidth={1.7} />
                <p className="mt-3 text-sm font-semibold text-foreground">
                  No preview yet
                </p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
                  Build a Knowledge Pack first. You can review the Markdown
                  before exporting the zip.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function SuccessNotice({ pack }: { pack: KnowledgePack }) {
  return (
    <div className="flex items-start gap-2 rounded-md border border-accent/35 bg-accent/8 p-3">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
      <p className="text-sm leading-6 text-muted">
        Knowledge Pack ready. Review the preview, then export the Markdown zip.
        {pack.stats.skippedCount > 0
          ? ` ${pack.stats.skippedCount.toLocaleString("en")} file${
              pack.stats.skippedCount === 1 ? " was" : "s were"
            } skipped and listed in the source inventory.`
          : ""}
      </p>
    </div>
  );
}

function SummaryScreen({ pack }: { pack: KnowledgePack }) {
  return (
    <section className="rounded-md border border-border bg-surface p-3">
      <div className="mb-3 flex items-center gap-2">
        <BarChart3 className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold text-foreground">Summary</h3>
      </div>
      <div className="grid gap-2">
        <SummaryRow label="Files scanned" value={pack.stats.filesScanned} />
        <SummaryRow label="Prompts found" value={pack.stats.promptsFound} />
        <SummaryRow label="SOPs found" value={pack.stats.sopsFound} />
        <SummaryRow
          label="Automations found"
          value={pack.stats.automationsFound}
        />
        <SummaryRow label="Decisions found" value={pack.stats.decisionsFound} />
      </div>
    </section>
  );
}

function SummaryRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md bg-background px-3 py-2">
      <span className="text-sm font-medium text-muted">{label}</span>
      <span className="font-mono text-sm font-semibold text-foreground">
        {value.toLocaleString("en")}
      </span>
    </div>
  );
}

function PreviewTabs({
  activeTarget,
  onChange,
}: {
  activeTarget: PreviewTarget;
  onChange: (target: PreviewTarget) => void;
}) {
  const options: Array<{ id: PreviewTarget; label: string }> = [
    { id: "summary", label: "Summary" },
    { id: "full", label: "Full Pack" },
    ...KNOWLEDGE_CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ];

  return (
    <div className="flex flex-wrap gap-2 border-b border-border bg-surface p-3">
      {options.map((option) => (
        <button
          className={`h-8 rounded-md border px-3 text-xs font-semibold transition ${
            activeTarget === option.id
              ? "border-primary bg-primary text-white"
              : "border-border bg-background text-muted hover:border-primary hover:text-foreground"
          }`}
          key={option.id}
          onClick={() => onChange(option.id)}
          aria-pressed={activeTarget === option.id}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function StepHeader({
  icon: Icon,
  label,
  title,
}: {
  icon: ElementType;
  label: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-primary">
        <Icon size={20} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase text-muted">{label}</p>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number | string;
  tone?: "default" | "warning";
}) {
  return (
    <div className="rounded-md border border-border bg-background p-3">
      <p className="text-xs font-medium uppercase text-muted">{label}</p>
      <p
        className={`mt-2 font-mono text-2xl font-semibold ${
          tone === "warning" ? "text-warning" : "text-foreground"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function FileList({
  documents,
  skippedFiles,
}: {
  documents: SourceDocument[];
  skippedFiles: SkippedFile[];
}) {
  const hasFiles = documents.length > 0 || skippedFiles.length > 0;

  if (!hasFiles) {
    return (
      <div className="mt-4 rounded-md border border-border bg-background p-3 text-sm text-muted">
        Ready for exported AI chats, prompt notes, SOP folders, and workflow
        docs.
      </div>
    );
  }

  return (
    <div className="mt-4 max-h-48 space-y-2 overflow-y-auto pr-1">
      {documents.map((document) => (
        <div
          className="flex items-start gap-2 rounded-md border border-border bg-background p-3"
          key={document.id}
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {document.path || document.name}
            </p>
            <p className="mt-1 text-xs text-muted">
              {document.wordCount.toLocaleString("en")} words
            </p>
          </div>
        </div>
      ))}
      {skippedFiles.map((file) => (
        <div
          className="flex items-start gap-2 rounded-md border border-warning/30 bg-warning/8 p-3"
          key={`${file.path}-${file.reason}`}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {file.path || file.name}
            </p>
            <p className="mt-1 text-xs text-muted">{file.reason}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

async function readQueuedFile({ file, path }: QueuedFile): Promise<ReadResult> {
  const extension = extensionFor(path || file.name);

  if (KNOWN_BINARY_EXTENSIONS.has(extension)) {
    return {
      skipped: {
        name: file.name,
        path,
        reason: "This file type is not readable yet. Try a text, Markdown, JSON, CSV, HTML, XML, YAML, or RTF export.",
        size: file.size,
      },
    };
  }

  if (file.size === 0) {
    return {
      skipped: {
        name: file.name,
        path,
        reason: "This file is empty.",
        size: file.size,
      },
    };
  }

  try {
    const rawText = await file.text();

    if (isProbablyBinary(rawText)) {
      return {
        skipped: {
          name: file.name,
          path,
          reason: "This file does not appear to contain readable text.",
          size: file.size,
        },
      };
    }

    const text = normalizeImportedText(path || file.name, rawText);
    const wordCount = countWords(text);

    if (wordCount < 3) {
      return {
        skipped: {
          name: file.name,
          path,
          reason: "There is not enough readable text to extract.",
          size: file.size,
        },
      };
    }

    return {
      document: {
        extension,
        id: documentId(path, file),
        name: file.name,
        path,
        size: file.size,
        text,
        wordCount,
      },
    };
  } catch {
    return {
      skipped: {
        name: file.name,
        path,
        reason: "The browser could not read this file.",
        size: file.size,
      },
    };
  }
}

function queuedFilesFromFileList(fileList: FileList | null) {
  if (!fileList) {
    return [];
  }

  return Array.from(fileList).map((file) => ({
    file,
    path:
      (file as File & { webkitRelativePath?: string }).webkitRelativePath ||
      file.name,
  }));
}

async function queuedFilesFromDataTransfer(dataTransfer: DataTransfer) {
  const items = Array.from(dataTransfer.items ?? []);
  const entries: BrowserFileSystemEntry[] = [];

  for (const item of items) {
    const entry = (item as EntryCapableDataTransferItem).webkitGetAsEntry?.();

    if (entry) {
      entries.push(entry as BrowserFileSystemEntry);
    }
  }

  if (entries.length === 0) {
    return queuedFilesFromFileList(dataTransfer.files);
  }

  const nestedFiles = await Promise.all(
    entries.map((entry) => queuedFilesFromEntry(entry, "")),
  );
  const files = nestedFiles.flat();

  return files.length > 0 ? files : queuedFilesFromFileList(dataTransfer.files);
}

async function queuedFilesFromEntry(
  entry: BrowserFileSystemEntry,
  parentPath: string,
): Promise<QueuedFile[]> {
  if (entry.isFile) {
    const file = await fileFromEntry(entry as BrowserFileSystemFileEntry);
    return [
      {
        file,
        path: `${parentPath}${file.name}`,
      },
    ];
  }

  if (!entry.isDirectory) {
    return [];
  }

  const directory = entry as BrowserFileSystemDirectoryEntry;
  const children = await readAllDirectoryEntries(directory);
  const nestedFiles = await Promise.all(
    children.map((child) =>
      queuedFilesFromEntry(child, `${parentPath}${entry.name}/`),
    ),
  );

  return nestedFiles.flat();
}

function fileFromEntry(entry: BrowserFileSystemFileEntry) {
  return new Promise<File>((resolve, reject) => {
    entry.file(resolve, reject);
  });
}

async function readAllDirectoryEntries(
  directory: BrowserFileSystemDirectoryEntry,
) {
  const reader = directory.createReader();
  const entries: BrowserFileSystemEntry[] = [];

  while (true) {
    const batch = await new Promise<BrowserFileSystemEntry[]>(
      (resolve, reject) => {
        reader.readEntries(resolve, reject);
      },
    );

    if (batch.length === 0) {
      break;
    }

    entries.push(...batch);
  }

  return entries;
}

function mergeQueuedFiles(existingFiles: QueuedFile[], incomingFiles: QueuedFile[]) {
  const byKey = new Map<string, QueuedFile>();

  for (const item of [...existingFiles, ...incomingFiles]) {
    byKey.set(
      `${item.path}:${item.file.size}:${item.file.lastModified}`,
      item,
    );
  }

  return [...byKey.values()].sort((a, b) => a.path.localeCompare(b.path));
}

function isProbablyBinary(text: string) {
  if (text.includes("\u0000")) {
    return true;
  }

  const replacementCharacters = text.match(/\uFFFD/g)?.length ?? 0;
  return text.length > 0 && replacementCharacters / text.length > 0.01;
}

function documentId(path: string, file: File) {
  return `${path}:${file.size}:${file.lastModified}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
