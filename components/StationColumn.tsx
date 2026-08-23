import { findDoorIconFile } from "@/lib/doorIcon";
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

  return (
    <div
      className="flex flex-shrink-0 flex-col border border-zinc-400"
      style={{ width: params.platformCellWidth }}
    >
      <div
        className="flex items-center justify-center overflow-hidden border-b border-zinc-400 px-1 text-center text-sm font-bold text-zinc-900"
        style={{
          height: params.platformCellHeight,
          backgroundColor: colorDef.header?.color ?? "#CCCCCC",
        }}
      >
        {station.name}
      </div>
      {station.platforms.map((platform, i) => {
        const icon = findDoorIconFile(platform.doorType);
        return (
          <div
            key={`${platform.num}-${i}`}
            className="flex flex-shrink-0 items-center justify-between border-b border-zinc-400 px-1.5 last:border-b-0"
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
}
