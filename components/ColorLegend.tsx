import type { ColorDef } from "@/lib/types";

export default function ColorLegend({ colorDef }: { colorDef: ColorDef }) {
  const entries = Object.entries(colorDef).filter(([key]) => key !== "header");

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
      {entries.map(([key, { explanation, color }]) => (
        <div key={key} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="inline-block h-4 w-4 flex-shrink-0 rounded-sm border border-white/40"
            style={{ backgroundColor: color }}
          />
          <span className="text-sm text-zinc-50">{explanation}</span>
        </div>
      ))}
    </div>
  );
}
