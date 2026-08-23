import fs from "node:fs/promises";
import { findDoorIconFile } from "@/lib/doorIcon";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ doorType: string }> },
) {
  const { doorType } = await params;
  const found = findDoorIconFile(doorType);

  if (!found) {
    return new Response(null, { status: 404 });
  }

  const buffer = await fs.readFile(found.filePath);
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": found.mime,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
