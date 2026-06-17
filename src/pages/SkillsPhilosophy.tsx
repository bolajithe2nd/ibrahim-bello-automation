import { motion } from "framer-motion";
import FlowingMenu from "./FlowingMenu";

const skillCategories = [
  {
    link: "#",
    text: "Automation Platforms",
    items: [
      { name: "Make.com", url: "https://cdn.simpleicons.org/make" },
      { name: "n8n", url: "https://cdn.simpleicons.org/n8n" },
      { name: "Airtable", url: "https://cdn.simpleicons.org/airtable" },
      { name: "Zapier", url: "https://cdn.simpleicons.org/zapier" },
      { name: "Webhooks", url: "https://cdn.simpleicons.org/fastapi" },
    ],
  },
  {
    link: "#",
    text: "AI and Voice",
    items: [
      { name: "OpenAI", url: "https://thesvg.org/icons/openai/default.svg" },
      { name: "Claude", url: "https://thesvg.org/icons/claude-ai/default.svg" },
      { name: "VAPI", url: "https://thesvg.org/icons/vapi/default.svg" },
      { name: "LLM APIs", url: "https://cdn.simpleicons.org/graphql" },
      {
        name: "Prompt Engineering",
        url: "https://cdn.simpleicons.org/langchain",
      },
    ],
  },
  {
    link: "#",
    text: "Integrations",
    items: [
      { name: "Gmail", url: "https://cdn.simpleicons.org/gmail" },
      {
        name: "Google Sheets",
        url: "https://cdn.simpleicons.org/googlesheets",
      },
      { name: "Google Docs", url: "https://cdn.simpleicons.org/googledocs" },
      {
        name: "Apify",
        url: "https://apify.com/img/apify-logo/apify-symbol-200x200.svg",
      },
      { name: "Notion", url: "https://thesvg.org/icons/notion/default.svg" },
    ],
  },
];

const SkillsPhilosophy = () => {
  return (
    // Unified layout using justify-center on all breakpoints to keep elements seamlessly grouped
    <section className="min-h-screen bg-white text-black font-sans flex flex-col justify-center">
      <div className="w-full px-6 md:px-12 lg:px-16 pt-24 pb-12 md:pt-12 md:pb-12 bg-white z-10 md:flex-shrink-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-5 gap-y-8"
        >
          <div className="md:col-span-1">
            <h2
              id="stack"
              className="text-xs font-bold uppercase tracking-widest"
            >
              Stack
            </h2>
          </div>
          <div className="md:col-span-4">
            <blockquote className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-tight">
              "Reliable automation is not just speed. It is clear logic, safe
              fallback paths, and outcomes teams can trust."
            </blockquote>
            <p className="mt-6">— Ibrahim Bello</p>
          </div>
        </motion.div>
      </div>

      <div className="w-full border-t border-black relative overflow-hidden">
        <FlowingMenu
          items={skillCategories}
          speed={3}
          marqueeBgColor="#000000"
        />
      </div>
    </section>
  );
};

export default SkillsPhilosophy;
