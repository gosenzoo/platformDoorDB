import { findDoorIconFile } from "@/lib/doorIcon";
import { getPlatformsPerColumn, getStationColumns } from "@/lib/layout";
import type { ColorDef, Params, Station } from "@/lib/types";
import PlatformCell from "@/components/PlatformCell";

export default function StationColumn({
  station,
  params,
  colorDef,
}: {
  station: Station;
  params: Params;
  colorDef: ColorDef;
}) {
  const iconSize = params.platformCellHeight - params.doorIconOffset * 2;
  const platformsPerColumn = getPlatformsPerColumn(params);
  const columns = getStationColumns(station.platforms, platformsPerColumn);
  const totalWidth = columns.length * params.platformCellWidth;

  return (
    <div
      className="flex flex-shrink-0 flex-col"
      style={{ width: totalWidth }}
    >
      <div
        className="flex items-center justify-center overflow-hidden border border-zinc-400 px-1 text-center text-sm font-bold text-zinc-900"
        style={{
          height: params.platformCellHeight,
          backgroundColor: colorDef.header?.color ?? "#CCCCCC",
        }}
      >
        {station.name}
      </div>
      <div className="flex items-start">
        {columns.map((column, colIndex) => {
          const isFirstColumn = colIndex === 0;
          return (
            <div
              key={colIndex}
              className="flex flex-shrink-0 flex-col"
              style={{ width: params.platformCellWidth }}
            >
              {column.map((platform, i) => {
                const icon = findDoorIconFile(platform.doorType);
                return (
                  <PlatformCell
                    key={`${platform.num}-${i}`}
                    stationName={station.name}
                    platform={platform}
                    sources={station.sources ?? []}
                    statusText={colorDef[platform.doorCondition]?.explanation ?? platform.doorCondition}
                    iconSrc={icon ? `/api/doorImg/${encodeURIComponent(platform.doorType)}` : null}
                    iconSize={iconSize}
                    doorIconOffset={params.doorIconOffset}
                    cellHeight={params.platformCellHeight}
                    isFirstColumn={isFirstColumn}
                    backgroundColor={colorDef[platform.doorCondition]?.color ?? "transparent"}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
