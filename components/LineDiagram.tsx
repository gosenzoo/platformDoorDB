import type { ColorDef, LineData, Params, Station } from "@/lib/types";
import { getStationWidth } from "@/lib/layout";
import StationColumn from "./StationColumn";

const LINE_THICKNESS = 2;
const LINE_COLOR = "#555555";
const STUB_LENGTH = 32;

// 左端からの幅合計を足していき、最大横幅を超える駅情報は次の行に送る
function buildRows(stations: Station[], params: Params): Station[][] {
  const rows: Station[][] = [];
  let currentRow: Station[] = [];
  let currentWidth = 0;

  for (const station of stations) {
    const stationWidth = getStationWidth(station, params);
    const entryWidth = stationWidth + (currentRow.length > 0 ? params.stationGap : 0);

    if (currentRow.length > 0 && currentWidth + entryWidth > params.rowMaxWidth) {
      rows.push(currentRow);
      currentRow = [station];
      currentWidth = stationWidth;
    } else {
      currentRow.push(station);
      currentWidth += entryWidth;
    }
  }

  if (currentRow.length > 0) rows.push(currentRow);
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
  const rows = buildRows(lineData.data, params);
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
