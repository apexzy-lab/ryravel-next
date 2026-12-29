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
  ["about", "ryravel_about.html"],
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
    .replaceAll("—", ",")
    .replace(/\s*–\s*/g, " to ");
  const crossLinkTitles = {
    "Worldwide private travel": "Luxury travel planning",
    "Luxury family travel": "Family and multigenerational travel",
    "Bespoke honeymoons": "Honeymoons and journeys for two",
    "Private wellness retreats": "Restorative travel",
    "Corporate &amp; leadership retreats": "Team Restoration retreats",
    "Corporate & leadership retreats": "Team Restoration retreats",
  };
  for (const [oldTitle, newTitle] of Object.entries(crossLinkTitles)) {
    markup = markup.replaceAll(`>${oldTitle}<`, `>${newTitle}<`);
  }
  if (slug === "the-return") {
    markup = markup.replace(
      "Real journeys, documented from before the trip to after the return. Names are sometimes changed for privacy, and outcomes are personal.",
      "Real journeys, documented from before the trip to after the return. Some names are changed for privacy. Real names are shared with permission. Outcomes are personal."
    ).replace(/<p class="method-note">[\s\S]*?<\/p>/, "");
  }
  if (slug === "transformational-travel") {
    markup = markup
      .replace('<div class="eyebrow">How we design</div>\n      <h2>From a feeling <em>to a journey.</em></h2>', '<div class="eyebrow">The Ryravel method</div>\n      <h2>Travel designed backwards from <em>The Return.</em></h2>')
      .replace("We start with how you are right now: who is coming, your dates, your comfort and access needs, and your investment range. Dates and destinations come after.", "We start with how you are right now. Dates and destinations come after.")
      .replace("Arrival, the middle and the return each get their own pace. Rest is treated as preparation, not filler.", "Arrival, the middle and the return each get their own pace.")
      .replace("Coast, city, wilderness, island or mountain, chosen after the purpose is clear. Every proposal states inclusions, exclusions, availability and payment timing. Geography is not the brief. You are.", "Every experience has a reason to be there. Geography is not the brief. You are.")
      .replace("The ending gets the same care as the start: time to reflect and a gentler final night. We cannot promise an emotional outcome, only a less abrupt transition home.", "Every journey closes with a deliberate bridge back to daily life.")
      .replace('<a class="more" href="/the-return">How The Return works →</a></div>', '<a class="more" href="/about#method">How we design →</a></div>');
    const quiz = /<section id="feeling-quiz">[\s\S]*?<\/section>/i;
    if (!quiz.test(markup)) throw new Error("Transformational quiz section missing");
    markup = markup.replace(quiz, "__RYRAVEL_FEELING_QUIZ__");
  }
  const data = { title: title.trim(), description, markup: markup.trim(), css: css.trim() };
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, `${slug}.js`), `// Imported from ${filename}; source copy is intentionally kept verbatim.\nexport default ${JSON.stringify(data, null, 2)};\n`);
  console.log(`Imported ${slug}`);
}
