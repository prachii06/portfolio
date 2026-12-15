export function FigmaPrototype() {
  return (
    <section
      id="prototype"
      className="border-t border-[#1f1f1f] bg-[#050505] px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-6 bg-[#303030]" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
            INTERACTIVE PROTOTYPE
          </span>
        </div>

        <div className="relative w-full overflow-hidden border border-[#242424] bg-[#080808] aspect-video">
          <iframe
            style={{ border: "1px solid rgba(0, 0, 0, 0.1)" }}
            className="h-full w-full"
            src="https://embed.figma.com/proto/YeA2Q3To7VAMeVqEDRtlRZ/Untitled?scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=2-2&starting-point-node-id=2%3A2&embed-host=share"
            allowFullScreen
            title="Figma Interactive Prototype"
          />
        </div>
      </div>
    </section>
  );
}

