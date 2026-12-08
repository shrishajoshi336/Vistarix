import { readFile } from "node:fs/promises";
import path from "node:path";

export interface OgFont {
  name: string;
  data: ArrayBuffer;
  style: "normal";
  weight: 500 | 700;
}

let cachedFonts: Promise<OgFont[]> | null = null;

async function readFontBuffer(filename: string): Promise<ArrayBuffer> {
  const filePath = path.join(process.cwd(), "app", "fonts", filename);
  const buf = await readFile(filePath);
  return Uint8Array.from(buf).buffer;
}

/**
 * Loads bundled Plus Jakarta Sans & IBM Plex Sans TTFs once for ImageResponse OG cards.
 */
export function getOgFonts(): Promise<OgFont[]> {
  if (!cachedFonts) {
    cachedFonts = Promise.all([
      readFontBuffer("PlusJakartaSans-Bold.ttf"),
      readFontBuffer("IBMPlexSans-Medium.ttf"),
    ]).then(([jakarta, plexSans]) => [
      {
        name: "Plus Jakarta Sans",
        data: jakarta,
        style: "normal",
        weight: 700,
      },
      {
        name: "IBM Plex Sans",
        data: plexSans,
        style: "normal",
        weight: 500,
      },
    ]);
  }
  return cachedFonts;
}
