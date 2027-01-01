import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { journeys } from "../app/data.js";
import { caseStudies } from "../app/case-studies/caseStudies.js";
import { feelingArcs } from "../app/feelingArcs.js";
import { passageArticles } from "../app/passage/articles.js";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");
const has = (path) => existsSync(join(root, path));
const checks = [];
function check(name, fn) {
  try { fn(); checks.push([name, true]); }
  catch (error) { checks.push([name, false, error.message]); }
}
const includes = (file, value) => assert.ok(read(file).includes(value), `${file} must include ${value}`);
const excludes = (file, value) => assert.ok(!read(file).includes(value), `${file} must exclude ${value}`);

check("crawl routes and organization schema", () => {
  for (const file of ["app/robots.js", "app/sitemap.js", "app/layout.jsx", "app/seo.js"]) assert.ok(has(file));
  includes("app/layout.jsx", "organizationJsonLd");
  includes("app/layout.jsx", "metadataBase");
  includes("app/robots.js", "OAI-SearchBot");
  includes("app/robots.js", "/curator-desk");
  includes("app/seo.js", "Maryangel Ajuzieogu");
  includes("app/seo.js", "instagram.com/byryravel/");
});
check("current shared footer", () => {
  const file = "app/components/SiteChrome.jsx";
  for (const value of ["RYRAVEL", "THE RETURN.", "instagram.com/byryravel/", "mailto:retreats@ryravel.com", "Our approach", "The founder", "footer-social-links"]) includes(file, value);
  includes(file, "© 2021 to {copyrightYear} Ryravel. All Rights Reserved.");
  includes(file, "new Date().getFullYear()");
  excludes(file, "© 2026 Ryravel. All rights reserved.");
  for (const value of ["journeybyry", "hello@ryravel.com", "suspended", "We travel not to escape life"]) excludes(file, value);
});
check("removed notice routes redirect to newsroom", () => {
  assert.ok(!has("app/newsroom/instagram-account-update/page.jsx"));
  includes("next.config.mjs", 'source: "/newsroom/instagram-account-update", destination: "/newsroom", permanent: true');
  excludes("app/sitemap.js", '"/newsroom/instagram-account-update"');
  excludes("app/newsroom/updates.js", "instagram-account-update");
});
check("editorial pages use shared chrome", () => {
  for (const slug of ["about", "the-return", "luxury-travel-planning", "luxury-family-travel", "luxury-honeymoons", "luxury-wellness-retreats", "luxury-corporate-retreats", "transformational-travel"]) {
    assert.ok(has(`app/${slug}/page.jsx`));
    assert.ok(has(`app/importedPages/generated/${slug}.js`));
    includes(`app/${slug}/page.jsx`, "EditorialSourcePage");
    const source = read(`app/importedPages/generated/${slug}.js`);
    assert.ok(source.includes('"markup":') && source.includes("<h1"));
    assert.ok(!source.includes("<header class=") && !source.includes("<footer class="));
  }
});
check("method matches on homepage and editorial pages", () => {
  for (const file of ["app/components/HomepageExperience.jsx", "app/importedPages/generated/about.js", "app/importedPages/generated/transformational-travel.js", "app/importedPages/generated/luxury-travel-planning.js"]) {
    const content = read(file).replace(/<[^>]+>/g, "").replace(/\\n/g, " ").replace(/\\"/g, '"');
    for (const step of ["Begin with a feeling", "Design the arc", "Place only what matters", "Plan the return"]) assert.ok(content.toLowerCase().includes(step.toLowerCase()), `${file} must include ${step}`);
  }
});
check("case studies remain complete and disclaimer consistent", () => {
  assert.equal(caseStudies.length, 7);
  assert.equal(new Set(caseStudies.map((study) => study.slug)).size, 7);
  for (const file of ["app/components/HomepageExperience.jsx", "app/importedPages/generated/the-return.js"]) includes(file, "Outcomes are personal.");
  for (const file of ["app/case-studies/page.jsx", "app/case-studies/CaseStudyArticle.jsx"]) includes(file, "caseStudyDisclaimer");
  includes("app/case-studies/disclaimer.js", "Some names are changed for privacy. Real names are shared with permission. Outcomes are personal.");
});
check("Stillness has five journeys, removed slugs redirect", () => {
  assert.equal(journeys.filter((journey) => journey.arc === "stillness").length, 5);
  for (const slug of ["st6", "st9"]) {
    assert.ok(!journeys.some((journey) => journey.slug === slug));
    includes("next.config.mjs", `source: "/journeys/${slug}", destination: "/journeys/stillness", permanent: true`);
  }
});
check("renamed journey routes and metadata", () => {
  for (const [oldSlug, newSlug] of [["ex6", "the-complete-restoration"], ["ex9", "pure-decompression"], ["rn9", "beach-then-wilderness"]]) {
    assert.ok(journeys.some((journey) => journey.slug === newSlug));
    includes("next.config.mjs", `source: "/journeys/${oldSlug}", destination: "/journeys/${newSlug}", permanent: true`);
  }
  includes("app/journeys/[slug]/page.jsx", "generateMetadata");
  includes("app/journeys/[slug]/page.jsx", "TouristTrip");
});
check("journey page narratives and unique CTAs", () => {
  for (const [file, title] of [["ResetJourney", "The Reset"], ["CalvingSeasonJourney", "The Calving Season"], ["CalvingIsolationJourney", "Calving Maximum Isolation"], ["FullCalvingArcJourney", "The Full Calving Arc"], ["ExhaustedRestoration", "The Complete Restoration"], ["ExhaustedRestorationSix", "Pure Decompression"], ["ExhaustedRestorationNine", "Beach, Then Wilderness"]]) {
    const source = read(`app/journeys/[slug]/${file}.jsx`);
    assert.ok(source.includes(title) && source.includes("Read the journey day by day"), file);
    assert.ok(source.includes("Request a private call"), file);
    assert.ok(!source.includes("Check availability") && !source.includes("Begin the conversation →") && !source.includes("Ask a curator"), file);
  }
  includes("app/journeys/[slug]/JourneyPlanning.jsx", "Plan {journey.title} privately →");
  includes("app/journeys/[slug]/ResetJourney.jsx", 'href="/the-return"');
});
check("journey planning order, matching quiz, and current travel dates", () => {
  for (const file of ["ResetJourney", "CalvingSeasonJourney", "CalvingIsolationJourney", "FullCalvingArcJourney", "ExhaustedRestoration", "ExhaustedRestorationSix", "ExhaustedRestorationNine"]) {
    const source = read(`app/journeys/[slug]/${file}.jsx`);
    const inclusions = source.indexOf("<JourneyInclusions included=");
    const journeyReturn = source.indexOf("<JourneyReturn />", inclusions);
    const investment = source.indexOf('className={styles.investment}', journeyReturn) >= 0 ? source.indexOf('className={styles.investment}', journeyReturn) : source.indexOf('className="restoration-price"', journeyReturn);
    assert.ok(inclusions >= 0 && journeyReturn > inclusions && investment > journeyReturn, `${file} must show inclusions and The Return before investment`);
  }
  includes("app/components/HomepageExperience.jsx", 'aria-label="Journeys matching your arc"');
  includes("app/request/page.jsx", "Choose this month or a future travel month.");
  includes("app/api/enquiries/route.js", "Choose this month or a future travel month.");
  includes("app/passage/page.jsx", "Trip for Two?");
});
check("journeys filters and shared feelings", () => {
  assert.equal(feelingArcs.length, 9);
  assert.equal(new Set(feelingArcs.map(({ slug }) => slug)).size, 9);
  for (const value of ["All arcs", "Stillness Collection", "All countries", "Who it’s for", "Feeling quiz"]) includes("app/journeys/JourneysExperience.jsx", value);
  includes("app/request/page.jsx", "feelingArcs");
});
check("Passage article registry and schema", () => {
  assert.ok(passageArticles.length >= 12);
  includes("app/passage/schema.js", "Article");
  includes("app/passage/page.jsx", "FeelingQuiz");
  includes("app/passage/does-your-relationship-need-a-couples-getaway/page.jsx", "Does Your Relationship Need a Trip for Two?");
});
check("request tracking contract remains intact", () => {
  includes("app/request/page.jsx", 'useState("written-enquiry")');
  includes("app/request/page.jsx", 'trackFunnel("enquiry_submitted"');
  includes("app/request/page.jsx", "turnstileMount");
});
check("public metadata and source omit retired accounts and contact", () => {
  for (const file of ["app/seo.js", "app/components/SiteChrome.jsx", "app/sitemap.js", "app/newsroom/updates.js"]) {
    excludes(file, "journeybyry");
    excludes(file, "hello@ryravel.com");
  }
});

for (const [name, passed, error] of checks) console.log(`${passed ? "PASS" : "FAIL"} ${name}${error ? `: ${error}` : ""}`);
const failures = checks.filter(([, passed]) => !passed).length;
console.log(`${checks.length - failures}/${checks.length} checks passed`);
if (failures) process.exitCode = 1;
