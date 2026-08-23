export interface Platform {
  num: string;
  doorCondition: string;
  doorType: string;
}

export interface Station {
  name: string;
  platforms: Platform[];
}

export interface LineData {
  lineName: string;
  data: Station[];
}

export interface Params {
  rowMaxHeight: number;
  rowMaxWidth: number;
  rowGap: number;
  stationGap: number;
  doorIconOffset: number;
  platformCellWidth: number;
  platformCellHeight: number;
  headerBackgroundColor: string;
}

export interface ColorDefEntry {
  explanation: string;
  color: string;
}

export type ColorDef = Record<string, ColorDefEntry>;
