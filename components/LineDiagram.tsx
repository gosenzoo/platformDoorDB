import type { ColorDef, LineData, Params, Station } from "@/lib/types";
import StationColumn from "./StationColumn";

const LINE_THICKNESS = 2;
const LINE_COLOR = "#555555";
const STUB_LENGTH = 32;

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

function Connector({ width, marginTop }: { width: number; marginTop: number }) {
  return (
    <div
      aria-hidden
      style={{
        width,
        height: LINE_THICKNESS,
        marginTop,
        backgroundColor: LINE_COLOR,
        flexShrink: 0,
      }}
    />
  );
}

export default function LineDiagram({
  lineData,
  params,
  colorDef,
}: {
  lineData: LineData;
  params: Params;
  colorDef: ColorDef;
}) {
  const rows: Station[][] = chunk(lineData.data, params.maxStationsPerRow);
  // 連結線の高さ = 見出しセル(先頭セル)の中央高さ
  const connectorMarginTop = params.platformCellHeight / 2 - LINE_THICKNESS / 2;

  return (
    <div
      className="flex flex-col"
      style={{ gap: params.rowGap, width: "max-content" }}
    >
      {rows.map((row, rowIndex) => {
        const isFirstRow = rowIndex === 0;
        const isLastRow = rowIndex === rows.length - 1;

        return (
          <div key={rowIndex} className="flex items-start">
            {!isFirstRow && (
              <Connector width={STUB_LENGTH} marginTop={connectorMarginTop} />
            )}
            {row.map((station, i) => (
              <div key={`${rowIndex}-${i}-${station.name}`} className="flex items-start">
                {i > 0 && (
                  <Connector
                    width={params.stationGap}
                    marginTop={connectorMarginTop}
                  />
                )}
                <StationColumn
                  station={station}
                  params={params}
                  colorDef={colorDef}
                />
              </div>
            ))}
            {!isLastRow && (
              <Connector width={STUB_LENGTH} marginTop={connectorMarginTop} />
            )}
          </div>
        );
      })}
    </div>
  );
}
