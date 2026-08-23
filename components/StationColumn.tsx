import { findDoorIconFile } from "@/lib/doorIcon";
import { getPlatformsPerColumn, getStationColumns } from "@/lib/layout";
import type { ColorDef, Params, Station } from "@/lib/types";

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
                  <div
                    key={`${platform.num}-${i}`}
                    className={
                      "flex flex-shrink-0 items-center justify-between border-b border-r border-zinc-400 px-1.5" +
                      (isFirstColumn ? " border-l" : "")
                    }
                    style={{
                      height: params.platformCellHeight,
                      backgroundColor: colorDef[platform.doorCondition]?.color ?? "transparent",
                    }}
                  >
                    <span className="text-sm font-medium text-zinc-900">
                      {platform.num}
                    </span>
                    {icon && (
                      <img
                        src={`/api/doorImg/${encodeURIComponent(platform.doorType)}`}
                        alt={platform.doorType}
                        width={iconSize}
                        height={iconSize}
                        style={{
                          width: iconSize,
                          height: iconSize,
                          marginRight: params.doorIconOffset,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
