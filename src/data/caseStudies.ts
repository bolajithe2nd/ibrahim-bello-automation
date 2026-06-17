export interface CaseStudy {
  id: string;
  title: string;
  stack: string;
  description: string;
  cta: string;
  image: string;
  link?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "001",
    title: "Voice-Based Customer Support Agent",
    stack: "Claude Code / n8n / VAPI",
    description:
      "A production-style voice support system that handles repetitive tier-1 queries, retrieves answers from approved knowledge, and escalates sensitive or low-confidence cases to human agents.",
    cta: "View Demo",
    image: "/p1.png",
    link: "https://www.loom.com/share/0341e7c4b9584908af8c0f8602a3b3a2",
  },
  {
    id: "002",
    title: "Content Generation & Publishing Automation",
    stack: "n8n / Antigravity Frontend / LLM APIs",
    description:
      "An end-to-end content system that turns ideas into SEO-optimized drafts, adapts output for LinkedIn, X, and newsletter formats, and supports publishing or scheduling with human review.",
    cta: "View Demo",
    image: "/p2.png",
    link: "https://www.loom.com/share/7f3af5b710a24e1e84962e2831fe9a97",
  },
  {
    id: "003",
    title: "Proposal Generation & Delivery Automation",
    stack: "n8n / Airtable / Google Docs",
    description:
      "A proposal automation system that converts post-call form inputs into polished documents, routes internal approval in Airtable, and sends only after approval with full traceability.",
    cta: "View Demo",
    image: "/p3.png",
    link: "https://www.loom.com/share/6422521e91f54434b79767640716f57d",
  },
  {
    id: "004",
    title: "Reporting & Dashboard Automation",
    stack: "Make.com / Airtable / Google Sheets",
    description:
      "A Make.com reporting system triggered from Airtable that pulls cross-department data, calculates key metrics, and updates a centralized dashboard for ongoing performance visibility.",
    cta: "View Demo",
    image: "/p4.png",
    link: "https://www.loom.com/share/62d2faa76928410d9d468a64fcc789ed",
  },
  {
    id: "005",
    title: "Lead Generation & Outreach Automation",
    stack: "n8n / Airtable / Apify",
    description:
      "An outbound automation system that collects target criteria, sources qualified prospects, enriches company context, and drafts personalized email and LinkedIn outreach for human review.",
    cta: "View Demo",
    image: "/p5.png",
    link: "https://www.loom.com/share/29a17a231dd44ebdbe8f631d83834654",
  },
  {
    id: "006",
    title: "Invoice Inbox Automation",
    stack: "Make.com / Gmail / Google Sheets",
    description:
      "An inbox automation system that detects invoice-related emails, extracts details from PDF attachments or email body text, and logs structured records to Google Sheets with traceable metadata.",
    cta: "View Demo",
    image: "/p6.png",
    link: "https://www.loom.com/share/1327aabc7cdc458a804ba4011d1aa77a",
  },
];
