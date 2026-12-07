// Pulls the public GitHub contribution calendar into src/data/contributions.json.
// Runs before the build; a network failure keeps the existing snapshot instead of
// failing the build, so the site always ships with data.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const USER = "SovertoroGod";
const OUT_DIR = path.resolve("src/data");
const OUT = path.join(OUT_DIR, "contributions.json");

function parse(html) {
  // Each cell's count lives in a sibling <tool-tip for="contribution-day-component-W-D">,
  // while the cell itself carries the date and level.
  const counts = new Map();
  for (const tip of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const text = tip[2];
    counts.set(
      tip[1],
      text.startsWith("No contributions") ? 0 : Number(text.match(/(\d+) contribution/)?.[1] ?? 0),
    );
  }

  const days = [];
  for (const tag of html.matchAll(/<td\b[^>]*>/g)) {
    const cell = tag[0];
    const date = cell.match(/data-date="([\d-]+)"/)?.[1];
    if (!date) continue;
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    const level = Number(cell.match(/data-level="(\d+)"/)?.[1] ?? 0);
    days.push({ date, count: counts.get(id) ?? 0, level: Number.isFinite(level) ? level : 0 });
  }
  days.sort((a, b) => (a.date < b.date ? -1 : 1));
  return days;
}

try {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { "user-agent": "portfolio-build", accept: "text/html" },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const days = parse(await res.text());
  if (days.length < 300) throw new Error(`only ${days.length} days parsed`);
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(
    OUT,
    JSON.stringify({ user: USER, fetchedAt: new Date().toISOString(), days }, null, 2) + "\n",
  );
  console.log(`contributions: wrote ${days.length} days`);
} catch (error) {
  let kept = false;
  try {
    const snapshot = JSON.parse(await readFile(OUT, "utf8"));
    kept = Array.isArray(snapshot.days) && snapshot.days.length > 0;
  } catch {}
  console.warn(
    `contributions: fetch failed (${error.message}) — ${kept ? "keeping existing snapshot" : "no snapshot available"}`,
  );
}
