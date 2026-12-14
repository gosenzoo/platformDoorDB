import Link from "next/link";
import { notFound } from "next/navigation";
import { getColorDef, getLineData, getParams } from "@/lib/data";
import LineDiagram from "@/components/LineDiagram";
import ColorLegend from "@/components/ColorLegend";
import PlatformPopupProvider from "@/components/PlatformPopupProvider";

export default async function LinePage({
  params,
}: {
  params: Promise<{ operatorId: string; lineId: string }>;
}) {
  const { operatorId, lineId } = await params;
  const lineData = getLineData(operatorId, lineId);

  if (!lineData) {
    notFound();
  }

  const paramDef = getParams();
  const colorDef = getColorDef();

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <header
        className="flex flex-col gap-3 px-4 py-3"
        style={{ backgroundColor: paramDef.headerBackgroundColor }}
      >
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex-shrink-0 rounded border border-white/40 px-3 py-1.5 text-sm font-medium text-zinc-50 transition-colors hover:bg-white/10"
          >
            ← 路線選択に戻る
          </Link>
          <h1 className="text-lg font-bold text-zinc-50">
            {lineData.lineName}
          </h1>
        </div>
        <ColorLegend colorDef={colorDef} />
      </header>
      <main className="flex-1 overflow-auto p-6">
        <PlatformPopupProvider>
          <LineDiagram lineData={lineData} params={paramDef} colorDef={colorDef} />
        </PlatformPopupProvider>
      </main>
    </div>
  );
}
