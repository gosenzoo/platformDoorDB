"use client";

import { usePlatformPopup } from "@/components/PlatformPopupProvider";
import type { Platform, Source } from "@/lib/types";

export default function PlatformCell({
  stationName,
  platform,
  sources,
  statusText,
  iconSrc,
  iconSize,
  doorIconOffset,
  cellHeight,
  isFirstColumn,
  backgroundColor,
}: {
  stationName: string;
  platform: Platform;
  sources: Source[];
  statusText: string;
  iconSrc: string | null;
  iconSize: number;
  doorIconOffset: number;
  cellHeight: number;
  isFirstColumn: boolean;
  backgroundColor: string;
}) {
  const { open } = usePlatformPopup();

  return (
    <div
      onClick={() =>
        open({
          stationName,
          platformNum: platform.num,
          statusText,
          iconSrc,
          iconAlt: platform.doorType,
          comments: platform.comments ?? "",
          sources,
        })
      }
      className={
        "flex flex-shrink-0 cursor-pointer items-center justify-between border-b border-r border-zinc-400 px-1.5" +
        (isFirstColumn ? " border-l" : "")
      }
      style={{
        height: cellHeight,
        backgroundColor,
      }}
    >
      <span className="text-sm font-medium text-zinc-900">{platform.num}</span>
      {iconSrc && (
        <img
          src={iconSrc}
          alt={platform.doorType}
          width={iconSize}
          height={iconSize}
          style={{
            width: iconSize,
            height: iconSize,
            marginRight: doorIconOffset,
          }}
        />
      )}
    </div>
  );
}
