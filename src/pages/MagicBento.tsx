const depthPillars = [
  {
    label: "API Integrations and Backend Logic",
    description:
      "I build automation systems that connect apps, APIs, and internal tools with clear routing and dependable execution paths.",
  },
  {
    label: "Custom Python and Node Scripts",
    description:
      "For edge cases where no-code steps break down, I implement scripts that preserve data quality and keep workflows stable.",
  },
  {
    label: "Data Modeling and Validation",
    description:
      "I define structured schemas, validation checks, and metadata tracking to improve reliability, auditability, and reporting accuracy.",
  },
  {
    label: "Deployment and Scaling Basics",
    description:
      "I design automation delivery with production-minded guardrails, fallback handling, and practical monitoring for long-term operations.",
  },
];

const MagicBento = () => {
  return (
    <section id="depth" className="w-full bg-black text-white py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 md:mb-20 grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-16">
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em]">
              Technical Depth
            </h2>
          </div>
          <div className="lg:col-span-9">
            <p className="font-sans text-2xl md:text-4xl lg:text-5xl font-black uppercase leading-tight tracking-tight">
              Beyond No-Code
            </p>
            <p className="mt-4 text-sm md:text-base text-white/75 max-w-3xl">
              I combine no-code speed with engineering depth to build reliable automation systems that handle real production complexity.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {depthPillars.map((pillar) => (
            <article key={pillar.label} className="border border-white/20 p-6 md:p-8">
              <h3 className="font-sans text-base md:text-lg font-bold uppercase tracking-wide">
                {pillar.label}
              </h3>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-white/75">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MagicBento;
