import fs from "node:fs";
import path from "node:path";

/**
 * Map handoff `assets/dir/file-name.ext` → `/media/dir_file_name.ext`
 * with JPEG exceptions for optimized Drive pulls.
 */
const EXT_FALLBACKS = [".jpg", ".jpeg", ".webp", ".png"] as const;

export function assetToMedia(assetPath: string): string {
  const cleaned = assetPath
    .replace(/^assets\//, "")
    .replace(/^\//, "");
  const mapped = cleaned.replace(/\//g, "_").replace(/-/g, "_");
  return resolveExisting(`/media/${mapped}`);
}

function resolveExisting(candidate: string): string {
  const mediaRoot = path.join(process.cwd(), "public");
  const direct = path.join(mediaRoot, candidate.replace(/^\//, ""));
  if (fs.existsSync(direct)) return candidate;

  const parsed = path.parse(direct);
  for (const ext of EXT_FALLBACKS) {
    const alt = path.join(parsed.dir, `${parsed.name}${ext}`);
    if (fs.existsSync(alt)) {
      return `/${path.relative(mediaRoot, alt).split(path.sep).join("/")}`;
    }
  }
  return candidate;
}

export function mediaUrl(...parts: string[]): string {
  return assetToMedia(parts.join("/"));
}
