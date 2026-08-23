import type { Params, Station } from "./types";

// 1列あたりに収まる番線数(高さ上限を超える分は次の列へ折り返す)
export function getPlatformsPerColumn(params: Params): number {
  return Math.max(1, Math.floor(params.rowMaxHeight / params.platformCellHeight));
}

export function getStationColumns<T>(items: T[], platformsPerColumn: number): T[][] {
  const columns: T[][] = [];
  for (let i = 0; i < items.length; i += platformsPerColumn) {
    columns.push(items.slice(i, i + platformsPerColumn));
  }
  return columns.length > 0 ? columns : [[]];
}

export function getStationColumnCount(station: Station, params: Params): number {
  const platformsPerColumn = getPlatformsPerColumn(params);
  return Math.max(1, Math.ceil(station.platforms.length / platformsPerColumn));
}

export function getStationWidth(station: Station, params: Params): number {
  return getStationColumnCount(station, params) * params.platformCellWidth;
}
