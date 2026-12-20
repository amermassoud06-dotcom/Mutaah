import { mkdir, writeFile, stat } from "node:fs/promises";

const destination = "public/brand/mutaah-logo.png";
try {
  const current = await stat(destination);
  if (current.size > 1000) process.exit(0);
} catch { /* The deployment bootstrap may omit the binary logo to keep the upload small. */ }

const source = process.env.MUTAAH_BRAND_SOURCE_URL || "https://mutaah-platform.vercel.app/brand/mutaah-logo.png";
const response = await fetch(source, { signal: AbortSignal.timeout(20000) });
if (!response.ok) throw new Error(`Could not retrieve the owner-supplied MUTAAH logo (HTTP ${response.status}).`);
const type = response.headers.get("content-type") || "";
if (!type.includes("image/png")) throw new Error("The MUTAAH brand source did not return a PNG image.");
const bytes = Buffer.from(await response.arrayBuffer());
if (bytes.length < 1000 || bytes.length > 1_000_000) throw new Error("The retrieved brand image has an unexpected size.");
await mkdir("public/brand", { recursive: true });
await writeFile(destination, bytes);
