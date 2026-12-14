export interface Platform {
  num: string;
  doorCondition: string;
  doorType: string;
  // 番線ごとの補足(使用開始時期など)。未設定可
  comments?: string;
}

// ホームドア設置状況の根拠となる情報源
export interface Source {
  title: string;
  url: string;
}

export interface Station {
  name: string;
  platforms: Platform[];
  sources?: Source[];
}

export interface LineData {
  lineName: string;
  data: Station[];
}

// data/platformDB/stations.json の生データ形式
export interface StationRecord {
  stationId: number;
  stationName: string;
  platforms: Platform[];
  sources?: Source[];
}

// data/platformDB/lines.json の生データ形式(lineIdをキーとするオブジェクト)
export interface LineRecord {
  lineName: string;
  stationIdList: number[];
}

export type LinesFile = Record<string, LineRecord>;

// data/platformDB/[operatorId]/operatorInfo.json の生データ形式
export interface OperatorInfo {
  name: string;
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
