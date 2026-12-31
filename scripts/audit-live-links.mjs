const origin = "https://ryravel.com";
const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const links = new Map();
const failures = [];

for (const page of pages) {
  const response = await fetch(page);
  if (!response.ok) failures.push(`${response.status} page ${page}`);
  const html = await response.text();
  for (const match of html.matchAll(/<a\b[^>]*\bhref=(?:"([^"]*)"|'([^']*)')[^>]*>/gi)) {
    const raw = (match[1] || match[2]).replaceAll("&amp;", "&");
    if (!raw || raw.startsWith("javascript:")) continue;
    let url;
    try { url = new URL(raw, page); } catch { failures.push(`Invalid href ${raw} on ${page}`); continue; }
    if (url.origin !== origin || !["https:", "http:"].includes(url.protocol)) continue;
    url.hash = "";
    const target = url.toString();
    if (!links.has(target)) links.set(target, []);
    links.get(target).push(page);
  }
}

const targets = [...links.keys()];
for (let start = 0; start < targets.length; start += 12) {
  await Promise.all(targets.slice(start, start + 12).map(async (target) => {
    try {
      let response = await fetch(target, { method: "HEAD", redirect: "follow" });
      if (response.status === 405 || response.status === 501) response = await fetch(target);
      if (!response.ok) failures.push(`${response.status} link ${target} from ${links.get(target)[0]}`);
    } catch (error) { failures.push(`Link ${target}: ${error.message}`); }
  }));
}

console.log(`Checked ${pages.length} sitemap pages and ${targets.length} unique internal link targets.`);
console.log(failures.length ? failures.join("\n") : "PASS: No broken internal link targets.");
if (failures.length) process.exitCode = 1;
