import fs from "node:fs";
import path from "node:path";
import type {
  ColorDef,
  LineData,
  LinesFile,
  OperatorInfo,
  Params,
  Station,
  StationRecord,
} from "./types";

const DATA_ROOT = path.join(process.cwd(), "data");
const PLATFORM_DB_DIR = path.join(DATA_ROOT, "platformDB");
const DEF_DIR = path.join(DATA_ROOT, "def");

export interface LineSummary {
  slug: string;
  lineName: string;
}

export interface OperatorLineGroup {
  operatorId: string;
  operatorName: string;
  lines: LineSummary[];
}

function getOperatorDir(operatorId: string): string {
  const dir = path.resolve(PLATFORM_DB_DIR, operatorId);
  if (!dir.startsWith(PLATFORM_DB_DIR + path.sep)) {
    throw new Error(`Invalid operatorId: ${operatorId}`);
  }
  return dir;
}

function getOperatorIds(): string[] {
  return fs
    .readdirSync(PLATFORM_DB_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function readOperatorInfo(operatorId: string): OperatorInfo {
  const raw = fs.readFileSync(
    path.join(getOperatorDir(operatorId), "operatorInfo.json"),
    "utf-8",
  );
  return JSON.parse(raw) as OperatorInfo;
}

function readLinesFile(operatorId: string): LinesFile {
  const raw = fs.readFileSync(
    path.join(getOperatorDir(operatorId), "lines.json"),
    "utf-8",
  );
  return JSON.parse(raw) as LinesFile;
}

function readStationsFile(operatorId: string): StationRecord[] {
  const raw = fs.readFileSync(
    path.join(getOperatorDir(operatorId), "stations.json"),
    "utf-8",
  );
  return JSON.parse(raw) as StationRecord[];
}

export function getOperatorLineGroups(): OperatorLineGroup[] {
  return getOperatorIds().map((operatorId) => {
    const operatorInfo = readOperatorInfo(operatorId);
    const lines = readLinesFile(operatorId);
    return {
      operatorId,
      operatorName: operatorInfo.name,
      lines: Object.entries(lines).map(([lineId, line]) => ({
        slug: lineId,
        lineName: line.lineName,
      })),
    };
  });
}

export function getLineData(operatorId: string, lineId: string): LineData | null {
  let lines: LinesFile;
  let stations: StationRecord[];
  try {
    lines = readLinesFile(operatorId);
    stations = readStationsFile(operatorId);
  } catch {
    return null;
  }

  const line = lines[lineId];
  if (!line) return null;

  const stationById = new Map(stations.map((s) => [s.stationId, s]));

  const data: Station[] = line.stationIdList
    .map((id) => stationById.get(id))
    .filter((s): s is StationRecord => s !== undefined)
    .map((s) => ({ name: s.stationName, platforms: s.platforms, sources: s.sources }));

  return { lineName: line.lineName, data };
}

export function getParams(): Params {
  const raw = fs.readFileSync(path.join(DEF_DIR, "params.json"), "utf-8");
  return JSON.parse(raw) as Params;
}

export function getColorDef(): ColorDef {
  const raw = fs.readFileSync(path.join(DEF_DIR, "colorDef.json"), "utf-8");
  return JSON.parse(raw) as ColorDef;
}
