import fs from "node:fs";
import path from "node:path";
import type { ColorDef, LineData, Params } from "./types";

const DATA_ROOT = path.join(process.cwd(), "data");
const PLATFORM_DB_DIR = path.join(DATA_ROOT, "platformDB");
const DEF_DIR = path.join(DATA_ROOT, "def");

export interface LineSummary {
  slug: string;
  lineName: string;
}

export function getLineList(): LineSummary[] {
  const files = fs
    .readdirSync(PLATFORM_DB_DIR)
    .filter((file) => file.endsWith(".json"));

  return files.map((file) => {
    const slug = file.slice(0, -".json".length);
    const raw = fs.readFileSync(path.join(PLATFORM_DB_DIR, file), "utf-8");
    const json = JSON.parse(raw) as LineData;
    return { slug, lineName: json.lineName };
  });
}

export function getLineData(slug: string): LineData | null {
  const filePath = path.resolve(PLATFORM_DB_DIR, `${slug}.json`);
  if (!filePath.startsWith(PLATFORM_DB_DIR + path.sep)) return null;
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as LineData;
}

export function getParams(): Params {
  const raw = fs.readFileSync(path.join(DEF_DIR, "params.json"), "utf-8");
  return JSON.parse(raw) as Params;
}

export function getColorDef(): ColorDef {
  const raw = fs.readFileSync(path.join(DEF_DIR, "colorDef.json"), "utf-8");
  return JSON.parse(raw) as ColorDef;
}
