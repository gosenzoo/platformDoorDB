import fs from "node:fs";
import path from "node:path";

const DOOR_IMG_DIR = path.join(process.cwd(), "data", "doorImg");

// 探索順: 最初に見つかった拡張子のファイルを使用する
export const DOOR_ICON_EXTENSIONS = [
  "png",
  "jpg",
  "jpeg",
  "svg",
  "gif",
  "webp",
] as const;

const MIME_TYPES: Record<(typeof DOOR_ICON_EXTENSIONS)[number], string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  svg: "image/svg+xml",
  gif: "image/gif",
  webp: "image/webp",
};

export interface DoorIconFile {
  filePath: string;
  ext: (typeof DOOR_ICON_EXTENSIONS)[number];
  mime: string;
}

export function findDoorIconFile(doorType: string): DoorIconFile | null {
  for (const ext of DOOR_ICON_EXTENSIONS) {
    const filePath = path.resolve(DOOR_IMG_DIR, `${doorType}.${ext}`);
    if (!filePath.startsWith(DOOR_IMG_DIR + path.sep)) continue;
    if (fs.existsSync(filePath)) {
      return { filePath, ext, mime: MIME_TYPES[ext] };
    }
  }
  return null;
}
