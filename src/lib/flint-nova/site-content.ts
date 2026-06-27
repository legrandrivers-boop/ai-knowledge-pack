import {
  Archive,
  BookOpenText,
  BrainCircuit,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  FileArchive,
  FileSearch,
  FileText,
  FlaskConical,
  GitBranch,
  Layers,
  LockKeyhole,
  Mail,
  Map,
  MessagesSquare,
  Network,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  Workflow,
} from "lucide-react";
import type { ElementType } from "react";

export type NavItem = {
  href: string;
  label: string;
};

export type ContentCard = {
  description: string;
  icon: ElementType;
  label?: string;
  title: string;
};

export const githubUrl = "https://github.com/legrandrivers-boop/ai-knowledge-pack";
export const releasesUrl = `${githubUrl}/releases/latest`;
export const publicUiPath = "/knowledge-pack/app";
export const contactEmail = "hello@flintnova.com";
export const contactHref = `mailto:${contactEmail}`;

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/open-source", label: "Open Source" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const companyPillars: ContentCard[] = [
  {
    description:
      "Commercial software for practical AI adoption, starting with Flint Journey.",
    icon: Building2,
    title: "Products",
  },
  {
    description:
      "Assessments, workflow reviews and context engineering consulting for teams adopting AI.",
    icon: Briefcase,
    title: "Professional Services",
  },
  {
    description:
      "Local-first tools and Flint Nova Labs projects that can be inspected, forked and improved.",
    icon: GitBranch,
    title: "Open Source",
  },
];

export const productCards: ContentCard[] = [
  {
    description:
      "A career intelligence platform for organising career context, decisions, documents and next steps.",
    icon: Compass,
    label: "Career Intelligence Platform",
    title: "Flint Journey",
  },
];

export const serviceCards: ContentCard[] = [
  {
    description:
      "Identify practical AI opportunities, workflow risks and implementation priorities before buying tools or writing code.",
    icon: ClipboardCheck,
    label: "Assessment",
    title: "AI Readiness Assessment",
  },
  {
    description:
      "Map current processes, find AI-suitable bottlenecks and define a realistic improvement plan.",
    icon: Route,
    label: "Review",
    title: "AI Workflow Review",
  },
  {
    description:
      "Design the reusable context, prompts, knowledge packs and operating patterns that make AI systems reliable.",
    icon: Layers,
    label: "Consulting",
    title: "Context Engineering Consulting",
  },
];

export const trustSignals: ContentCard[] = [
  {
    description:
      "We minimise unnecessary data collection and make privacy boundaries visible in the product experience.",
    icon: ShieldCheck,
    title: "Privacy First",
  },
  {
    description:
      "We prefer local processing where it reduces risk and keeps users in control of sensitive material.",
    icon: LockKeyhole,
    title: "Local First",
  },
  {
    description:
      "Open-source work is designed to be inspected, discussed and improved by contributors.",
    icon: GitBranch,
    title: "Open Source",
  },
  {
    description:
      "We focus on specific workflows, measurable adoption steps and systems that people can actually operate.",
    icon: Target,
    title: "Practical AI",
  },
  {
    description:
      "We document tradeoffs, implementation limits and review points instead of hiding them behind broad claims.",
    icon: FileSearch,
    title: "Transparent Engineering",
  },
];

export const researchCards: ContentCard[] = [
  {
    description:
      "How organisations can identify realistic AI opportunities before committing to platforms or vendors.",
    icon: BookOpenText,
    label: "Future article",
    title: "AI readiness without the theatre",
  },
  {
    description:
      "Why reusable context, source references and review loops matter more than prompt volume.",
    icon: BrainCircuit,
    label: "Future article",
    title: "Context engineering as operating discipline",
  },
  {
    description:
      "A plain-language view of local-first patterns for sensitive workflow and knowledge tools.",
    icon: LockKeyhole,
    label: "Future article",
    title: "Local-first AI tools for business work",
  },
];

export const labPrinciples: ContentCard[] = [
  {
    description:
      "Small, usable tools that solve a real operational problem before they become platforms.",
    icon: Wrench,
    title: "Practical tools",
  },
  {
    description:
      "Open-source software and field notes for teams learning how to work with AI responsibly.",
    icon: FlaskConical,
    title: "Flint Nova Labs",
  },
  {
    description:
      "Research written in plain language so technical and non-technical teams can make better decisions.",
    icon: BookOpenText,
    title: "Useful research",
  },
];

export const knowledgePackSignals: ContentCard[] = [
  {
    description:
      "Find reusable business context, SOPs, prompts, workflows, automations, decisions and templates.",
    icon: BrainCircuit,
    title: "Extract knowledge",
  },
  {
    description:
      "Turn scattered AI chats and working documents into a clean Markdown pack that can move with you.",
    icon: FileArchive,
    title: "Export Markdown",
  },
  {
    description:
      "Keep source references, confidence scores and review notes so unclear items are easy to check.",
    icon: ShieldCheck,
    title: "Review before use",
  },
];

export const howItWorks: ContentCard[] = [
  {
    description:
      "Drop exported AI chats, prompt notes, SOPs, workflow docs or folders of readable text files.",
    icon: Archive,
    label: "Step 1",
    title: "Add local files",
  },
  {
    description:
      "The tool scans files in the browser and groups useful material into clear knowledge categories.",
    icon: Sparkles,
    label: "Step 2",
    title: "Build the pack",
  },
  {
    description:
      "Preview the Markdown, check review markers, then download a portable zip for your workspace.",
    icon: FileText,
    label: "Step 3",
    title: "Export Markdown",
  },
];

export const privacyPromises: ContentCard[] = [
  {
    description: "Files are read locally in the browser. There is no upload path for source documents.",
    icon: LockKeyhole,
    title: "No uploads",
  },
  {
    description:
      "There are no accounts, login screens, tracking scripts, analytics, cookies, payments or databases.",
    icon: ShieldCheck,
    title: "No tracking",
  },
  {
    description:
      "The current release does not call remote AI models. Future AI APIs would require explicit user opt-in.",
    icon: Network,
    title: "No remote AI calls",
  },
];

export const audiences: ContentCard[] = [
  {
    description:
      "Turn customer research, prompt experiments and process notes into context your next AI session can use.",
    icon: FlaskConical,
    title: "AI-native founders",
  },
  {
    description:
      "Preserve decisions, handoffs and operating procedures without locking them inside chat tools.",
    icon: Workflow,
    title: "Operators and teams",
  },
  {
    description:
      "Study a small local-first codebase and contribute improvements without cloud account setup.",
    icon: GitBranch,
    title: "Open-source contributors",
  },
];

export const contactOptions: ContentCard[] = [
  {
    description:
      "Discuss AI readiness, workflow reviews, context engineering or practical implementation planning.",
    icon: Mail,
    title: "Talk to Flint Nova",
  },
  {
    description:
      "For open-source work, use GitHub issues and discussions so the conversation stays visible to contributors.",
    icon: MessagesSquare,
    title: "Open-source collaboration",
  },
  {
    description:
      "Flint Nova does not publish a customer-facing office location. The website is for digital contact only.",
    icon: Map,
    title: "Remote-first contact",
  },
];

export const roadmap: ContentCard[] = [
  {
    description:
      "Better category detection, tests, real browser screenshots and stronger review workflows.",
    icon: ShieldCheck,
    label: "v0.2",
    title: "Review quality",
  },
  {
    description:
      "Local adapters for common AI export formats and clearer Markdown profiles for knowledge tools.",
    icon: FileArchive,
    label: "v0.3",
    title: "Import adapters",
  },
  {
    description:
      "Stable local parsers, documented extension points and a mature contributor workflow.",
    icon: GitBranch,
    label: "v1.0",
    title: "Stable foundation",
  },
];
