interface SectionLabelProps {
  label: string;
}

export function SectionLabel({ label }: SectionLabelProps) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="h-px w-6 bg-[#303030]" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]">
        {label}
      </span>
    </div>
  );
}
