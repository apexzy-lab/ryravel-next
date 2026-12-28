import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-time, deterministic import of user-supplied page copy. The output is
// committed so production never reads a local Downloads folder.
const sourceDir = process.env.RYRAVEL_EDITORIAL_SOURCE_DIR || "C:/Users/apexz/Downloads";
const outputDir = join(process.cwd(), "app", "importedPages", "generated");
const sources = [
  ["luxury-travel-planning", "ryravel_luxury_travel_planning.html"],
  ["luxury-family-travel", "ryravel_luxury_family_travel 1.html"],
  ["luxury-honeymoons", "ryravel_luxury_honeymoons 1.html"],
  ["luxury-wellness-retreats", "ryravel_luxury_wellness_retreats 1.html"],
  ["luxury-corporate-retreats", "ryravel_luxury_corporate_retreats (1).html"],
  ["transformational-travel", "ryravel_transformational_travel.html"],
  ["the-return", "ryravel_the_return 1.html"],
];

for (const [slug, filename] of sources) {
  const source = readFileSync(join(sourceDir, filename), "utf8");
  const main = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  const css = source.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i)?.[1];
  const description = source.match(/<meta name="description" content="([^"]*)"/i)?.[1];
  const title = source.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  if (!main || !css || !description || !title) throw new Error(`Incomplete HTML source: ${filename}`);
  if (/<(?:script|iframe|object|embed)\b|\son[a-z]+\s*=|javascript:|data:text\/html/i.test(main)) {
    throw new Error(`Unsafe interactive markup in ${filename}`);
  }
  let markup = main
    .replace(/<!--[\s\S]*?-->/g, "")
    .replaceAll("https://ryravel.com/", "/")
    .replaceAll("https://www.ryravel.com/", "/")
    .replaceAll("—", ",");
  if (slug === "transformational-travel") {
    const quiz = /<section id="feeling-quiz">[\s\S]*?<\/section>/i;
    if (!quiz.test(markup)) throw new Error("Transformational quiz section missing");
    markup = markup.replace(quiz, "__RYRAVEL_FEELING_QUIZ__");
  }
  const data = { title: title.trim(), description, markup: markup.trim(), css: css.trim() };
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, `${slug}.js`), `// Imported from ${filename}; source copy is intentionally kept verbatim.\nexport default ${JSON.stringify(data, null, 2)};\n`);
  console.log(`Imported ${slug}`);
}
