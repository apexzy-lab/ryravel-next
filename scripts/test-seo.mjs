import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import legacyRedirects from "../legacy-redirects/worker.js";
import { caseStudies } from "../app/case-studies/caseStudies.js";
import { arcs, journeys } from "../app/data.js";
import { commercialServiceOrder, commercialServices } from "../app/commercialServices.js";
import { passageArticles } from "../app/passage/articles.js";
import { buildPassageCollectionSchema, buildPassageSchema } from "../app/passage/schema.js";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");
const assertions = [];
const check = (condition, message) => assertions.push({ condition, message });
const requestPage = read("app/request/page.jsx");
const retiredJourneySlugs = ["rn5", "rn7", "ro6", "ro8", "ro11", "adv7", "adv9", "adv11", "so6", "so8", "so11", "dc6", "dc7", "dc9", "dr6"];

check(!existsSync(join(root, "app", "journal")), "Journal route directory is removed");
check(!existsSync(join(root, "public", "journal")), "Journal asset directory is removed");

for (const file of ["app/components/SiteChrome.jsx", "app/data.js", "app/sitemap.js"]) {
  check(!read(file).includes("/journal"), `${file} contains no Journal route links`);
}

check(existsSync(join(root, "app", "robots.js")), "robots.txt route exists");
check(existsSync(join(root, "app", "sitemap.js")), "sitemap.xml route exists");
check(read("app/robots.js").includes("/curator-desk"), "Curator workspace is excluded from crawling");
check(read("app/robots.js").includes('userAgent: "OAI-SearchBot"'), "OpenAI search crawler is explicitly allowed");
check(read("app/robots.js").includes('userAgent: "Bingbot"'), "Bing and Copilot crawler is explicitly allowed");
check(read("app/layout.jsx").includes("organizationJsonLd"), "Organization structured data is present");
check(read("app/layout.jsx").includes("metadataBase"), "Absolute metadata base is configured");
check(read("app/page.jsx").includes("websiteJsonLd"), "WebSite structured data is present on the homepage");
check(read("app/seo.js").includes('alternateName: "Ryravel Travel"'), "WebSite structured data supplies a stable alternate name");
check(read("app/about/page.jsx").includes('"@type": "AboutPage"') && read("app/about/page.jsx").includes('"@id": "https://ryravel.com/about#maryangel"'), "About page connects Ryravel and its named founder in structured data");
check(read("app/page.jsx").includes('absoluteTitle: true'), "Homepage title begins with the Ryravel brand exactly");
check(read("app/page.jsx").includes("Ryravel | Bespoke Travel Designed Around How You Feel"), "Homepage title uses the broad feeling-led Ryravel positioning");
check(read("app/seo.js").includes("private journeys across Africa") && read("app/seo.js").includes("bespoke travel requests considered worldwide") && read("app/seo.js").includes('areaServed: ["Worldwide"'), "Global metadata distinguishes published African journeys from bespoke worldwide requests");
const accountNotice = read("app/newsroom/instagram-account-update/page.jsx");
check(accountNotice.includes("@ryravels") && accountNotice.includes("@journeybyry") && accountNotice.includes("second quarter of 2026") && accountNotice.includes("also suspended"), "Newsroom Instagram notice identifies both suspended accounts without speculating on cause");
check(accountNotice.includes("hello@ryravel.com") && accountNotice.includes("payment instruction"), "Official Instagram notice gives travellers a direct verification path");
check(accountNotice.includes('<span className="account-notice-profile-mark" aria-hidden="true"><svg') && read("app/globals.css").includes(".account-notice-profile-mark svg"), "Newsroom account card uses the Instagram icon instead of a decorative at sign");
check(accountNotice.includes("Meta&apos;s legal leadership") && accountNotice.includes("we have not received a response") && accountNotice.includes('dateTime="2026-11-04"') && !accountNotice.includes("current official Instagram"), "Official notice records the current appeal status and update date without claiming an active Instagram account");
const chrome = read("app/components/SiteChrome.jsx");
check(chrome.includes('href="/newsroom/instagram-account-update"') && chrome.includes('href="/newsroom"') && chrome.includes("Instagram @journeybyry is suspended") && read("app/sitemap.js").includes('"/newsroom/instagram-account-update"'), "Navigation leads to Newsroom and labels Instagram as suspended");
check(read("next.config.mjs").includes('{ source: "/official-instagram", destination: "/newsroom/instagram-account-update", permanent: true }') && !existsSync(join(root, "app", "official-instagram", "page.jsx")), "Old Instagram notice permanently redirects to its Newsroom release");
check(read("app/newsroom/page.jsx").includes("newsroomUpdates.map") && accountNotice.includes('"@type": "Article"') && accountNotice.includes('"@type": "BreadcrumbList"'), "Newsroom index and release expose editorial structured data");
const founderFeature = read("app/newsroom/maryangel-ajuzieogu-canvasrebel-interview/page.jsx");
check(founderFeature.includes("CanvasRebel / Founder interview") && founderFeature.includes("five earlier ventures") && founderFeature.includes("Zanzibar") && founderFeature.includes("sourceUrl"), "Founder feature credits and summarizes the original CanvasRebel interview");
check(founderFeature.includes('"@type": "NewsArticle"') && founderFeature.includes("citation: sourceUrl") && founderFeature.includes("canvasRebelFeature.image") && read("app/sitemap.js").includes('"/newsroom/maryangel-ajuzieogu-canvasrebel-interview"'), "Founder feature publishes article schema, portrait and sitemap entry");
check(existsSync(join(root, "public", "newsroom", "maryangel-ajuzieogu-canvasrebel.jpg")) && read("app/newsroom/updates.js").includes("newsroomUpdates = [canvasRebelFeature, instagramUpdate]"), "Supplied founder portrait and new newsroom entry are published together");
for (const url of ["https://www.facebook.com/ryravelhq/", "https://www.instagram.com/journeybyry/", "https://linkedin.com/company/ryravel", "https://www.pinterest.com/ryravels/", "https://x.com/ryravelhq"]) check(chrome.includes(url), `Footer links to supplied social profile ${url}`);
check(chrome.includes('className="footer-social-links"') && chrome.includes('aria-label={label}') && chrome.includes('target="_blank" rel="noopener noreferrer"'), "Footer social icons are accessible and open in a new tab");
const organizationSchemaSource = read("app/seo.js");
check(!organizationSchemaSource.includes('"https://www.instagram.com/journeybyry/"') && !organizationSchemaSource.includes('"https://www.instagram.com/ryravels/"') && ["facebook.com/ryravelhq", "linkedin.com/company/ryravel", "pinterest.com/ryravels", "x.com/ryravelhq"].every((url) => organizationSchemaSource.includes(url)), "Organization identity uses current supplied profiles and excludes suspended Instagram accounts");
check(retiredJourneySlugs.every((slug) => !journeys.some((journey) => journey.slug === slug)), "All requested journey records are removed from the catalogue");
check(retiredJourneySlugs.every((slug) => !read("app/components/HomepageExperience.jsx").includes(`/journeys/${slug}`)), "Homepage contains no links to retired journeys");
const homepageExperience = read("app/components/HomepageExperience.jsx");
check(homepageExperience.includes('journeyCatalogue.filter((journey) => journey.arc !== "stillness")') && homepageExperience.includes('journey-slider') && homepageExperience.includes('prefers-reduced-motion: reduce'), "Homepage journey slider uses the non-Stillness catalogue and respects reduced motion");
check(homepageExperience.includes('caseStudies.slice(0, 3)') && homepageExperience.includes('{study.quote}') && homepageExperience.includes('Read the full story') && !homepageExperience.includes('Sarah K.'), "Homepage testimonials come from linked case studies rather than the previous standalone quotes");
check(homepageExperience.includes('href="/journeys/stillness"') && homepageExperience.includes('id="stillness-heading"'), "Dedicated homepage Stillness feature is preserved");
check(homepageExperience.includes('setInterval') && homepageExperience.includes('6000') && homepageExperience.includes('Pause automatic sliding') && homepageExperience.includes('IntersectionObserver') && homepageExperience.includes('document.hidden') && homepageExperience.includes('onFocusCapture') && homepageExperience.includes('requestAnimationFrame(glide)') && homepageExperience.includes('cinematic-slide') && homepageExperience.includes('inert={!active'), "Full-frame journey slideshow glides automatically with pause, visibility and keyboard focus safeguards");
check(read("app/journeys/page.jsx").includes('journey.arc !== "stillness"') && read("app/sitemap.js").includes("journeys.some"), "Journey catalogue excludes Stillness tours while their dedicated collection routes remain discoverable");
const journeyIndex = read("app/journeys/JourneysExperience.jsx");
check(["Emotional arc", "Country / region", "Collection", "All collections", "Stillness Collection"].every((label) => journeyIndex.includes(label)), "Journey catalogue retains all three supplied filters and the Stillness collection");
check(!journeyIndex.includes('id="stillness"') && journeyIndex.includes('router.push("/journeys/stillness")') && journeys.filter((journey) => journey.arc === "stillness").length === 7, "Journey index omits its Stillness section and routes both Stillness filter choices to the dedicated seven-tour page");
check(read("app/journeys/JourneysExperience.jsx").includes('status: "Launched"') && read("app/journeys/JourneysExperience.jsx").includes('status: "Waitlist"'), "Journey experience distinguishes launched and waitlist arcs");
check(read("app/journeys/JourneysExperience.jsx").includes("<FeelingQuiz />") && read("app/components/HomepageExperience.jsx").includes("export function FeelingQuiz()"), "Journey page reuses the homepage feeling quiz");
check(read("app/journeys/[slug]/KimbilioJourney.module.css").includes("clamp(27px,3.1vw,44px)"), "Shared trip closing quote scale is aligned with the site typography");
check(!read("app/journeys/[slug]/page.jsx").includes('"saharan-stars": "ro6"') && !read("app/journeys/[slug]/page.jsx").includes('"patagonia-edge": "adv9"') && !read("app/journeys/[slug]/page.jsx").includes('"amalfi-slow": "ro8"'), "Legacy aliases no longer redirect to retired journeys");
check(commercialServiceOrder.length === 5 && commercialServiceOrder.every((slug) => Boolean(commercialServices[slug])), "Worldwide commercial travel service catalogue is complete");
for (const slug of commercialServiceOrder) {
  const pagePath = `app/${slug}/page.jsx`;
  check(existsSync(join(root, pagePath)), `${slug} commercial landing page exists`);
  check(read("app/sitemap.js").includes(`/${slug}`), `${slug} is discoverable through the sitemap`);
  check(read("app/components/SiteChrome.jsx").includes(`/${slug}`), `${slug} is internally linked from the site footer`);
}
const commercialPage = read("app/components/CommercialServicePage.jsx");
check(commercialPage.includes('"@type": "Service"') && commercialPage.includes('"@type": "FAQPage"') && commercialPage.includes('"@type": "BreadcrumbList"'), "Commercial pages publish Service, FAQ and breadcrumb structured data");
check(commercialPage.includes("areaServed") && commercialPage.includes('name: "Worldwide"'), "Commercial service schema declares worldwide coverage");
check(commercialPage.includes("/request?interest=") && requestPage.includes('params.get("interest")'), "Commercial intent is preserved into the progressive request form");
const corporatePage = read("app/luxury-corporate-retreats/page.jsx");
check(corporatePage.includes("Corporate retreats for teams that need more than a change of scenery.") && corporatePage.includes('id="method-heading"') && corporatePage.includes('id="measurement-heading"'), "Corporate retreat page follows the supplied v4 brief and method");
check(corporatePage.includes("service.proof.href") && corporatePage.includes("service.faq.map") && corporatePage.includes('"@type": "Service"') && corporatePage.includes('"@type": "FAQPage"'), "Corporate retreat page retains proof, FAQs and service schema");
check(corporatePage.includes("separately quoted add-ons") && corporatePage.includes("No document is downloaded or emailed automatically") && !corporatePage.includes("setTimeout"), "Corporate retreat page does not misrepresent add-ons or simulate PDF delivery");
const wellnessPage = read("app/luxury-wellness-retreats/page.jsx");
check(wellnessPage.includes("A private restorative journey designed around what recovery means to") && wellnessPage.includes('id="principles-heading"') && wellnessPage.includes('id="arrangements-heading"'), "Wellness retreat page follows the supplied restorative brief");
check(wellnessPage.includes("We do not replace") && wellnessPage.includes("$12,618") && !wellnessPage.includes("$26,000"), "Wellness retreat page keeps the care boundary and verified published price");
check(wellnessPage.includes("service.proof.href") && wellnessPage.includes('"@type": "FAQPage"') && wellnessPage.includes('"@type": "Service"') && wellnessPage.includes("<details"), "Wellness retreat page preserves proof and accessible, structured FAQs");
const honeymoonPage = read("app/luxury-honeymoons/page.jsx");
check(honeymoonPage.includes("A honeymoon designed for the two people") && honeymoonPage.includes('id="principles-heading"') && honeymoonPage.includes('id="arrangements-heading"'), "Honeymoon page follows the supplied couples brief");
check(honeymoonPage.includes("$18,000") && honeymoonPage.includes("$35,000") && honeymoonPage.includes("not guaranteed prices"), "Honeymoon page presents supplied prices as indicative rather than guaranteed");
check(honeymoonPage.includes("service.proof.href") && honeymoonPage.includes('"@type": "FAQPage"') && honeymoonPage.includes('"@type": "Service"') && honeymoonPage.includes("<details"), "Honeymoon page preserves proof and accessible, structured FAQs");
check(existsSync(join(root, "app", "travel-styles", "page.jsx")) && read("app/travel-styles/page.jsx").includes('"@type": "CollectionPage"') && read("app/travel-styles/page.jsx").includes('"@type": "ItemList"'), "Travel styles hub publishes a crawlable commercial collection");
check(read("app/components/HomepageExperience.jsx").includes('className="home-travel-styles"') && read("app/components/HomepageExperience.jsx").includes("Worldwide journey design"), "Homepage links into the worldwide commercial search architecture");
const feelingLedPage = read("app/transformational-travel/page.jsx");
check(feelingLedPage.includes('<div className="new-home fl-feeling-quiz"><FeelingQuiz /></div>'), "Transformational feeling quiz has its shared styling scope");
check(feelingLedPage.includes('title: "Transformational Travel Designed Around Feeling | Ryravel"') && feelingLedPage.includes('description: "Transformational travel that starts with a feeling, not a destination.') && feelingLedPage.includes('absoluteTitle: true'), "Emotion-led landing page has its requested canonical title and description");
check(feelingLedPage.includes("Transformational travel, designed around how you want to feel") && feelingLedPage.includes("Most transformational travel sells you an itinerary.") && feelingLedPage.includes("<FeelingQuiz />") && feelingLedPage.includes('/journeys/stillness'), "Emotion-led page explains the method, proves it with Stillness and reuses the feeling quiz");
check(read("app/components/HomepageExperience.jsx").includes('["Emotion-led journeys", "/transformational-travel"]') && read("app/travel-styles/page.jsx").includes('href="/transformational-travel"') && read("app/components/SiteChrome.jsx").includes('href="/transformational-travel"') && read("app/sitemap.js").includes('"/transformational-travel"'), "Emotion-led page is linked from homepage, travel styles and footer, and included in the sitemap");
check(read("app/request/layout.jsx").includes('path: "/request"'), "Request page has canonical metadata");
check(requestPage.includes('["US / Canada", "+1"]') && requestPage.includes('["United Kingdom", "+44"]') && requestPage.includes('["Australia", "+61"]') && requestPage.includes('["Singapore", "+65"]'), "Request page supports an international client base");
check(read("app/journeys/page.jsx").includes("Private Luxury Journeys Across Africa") && read("app/journeys/JourneysExperience.jsx").includes("private journeys across Africa"), "Journey index accurately describes its published African collection");
check(read("app/private-bespoke/page.jsx").includes('name: "Worldwide"') && read("app/private-bespoke/page.jsx").includes("If your destination is elsewhere"), "Private bespoke service accepts worldwide requests without promising every arrangement");
check(read("app/commercialServices.js").includes("Our published collections currently focus on Africa") && read("app/commercialServices.js").includes("Qatar, Dubai, the United States, Vietnam, Thailand, the United Kingdom, Iceland, Bali, Costa Rica and Brazil"), "Worldwide planning distinguishes current tours from supported past destinations");
check(read("app/about/page.jsx").includes('id="maryangel">Maryangel<br /><em>Ajuzieogu</em>') && read("app/seo.js").includes('name: "Maryangel Ajuzieogu"'), "Confirmed founder name is consistent on-page and in organization data");
const newAbout = read("app/about/page.jsx");
check(newAbout.includes("I needed quiet.") && newAbout.includes("Team Restoration") && newAbout.includes("What we won&apos;t claim") && newAbout.includes('href="/careers"'), "About page carries the supplied story, services, boundaries and careers link");
const careersPage = read("app/careers/page.jsx");
const careersClient = read("app/careers/CareersApplication.jsx");
const careersApi = read("app/api/careers/route.js");
check(careersPage.includes("Content Producer and Distribution Coordinator") && careersPage.includes("Operations and Delivery Coordinator") && careersPage.includes("Sales Development Associate") && careersPage.includes("How we hire"), "Careers page publishes all supplied roles and process");
check(read("app/sitemap.js").includes('"/careers"') && read("app/components/SiteChrome.jsx").includes('<Link href="/careers">Careers</Link>'), "Careers page is discoverable and linked from the shared footer");
check(careersClient.includes('action: "careers_application"') && careersClient.includes('fetch("/api/careers"') && careersClient.includes("if (!response.ok || !result.received)"), "Careers form requires security verification and a server-confirmed receipt");
check(careersApi.includes('verifyTurnstile(request, payload.turnstileToken, "careers_application")') && careersApi.includes('rateLimit(request, "careers-apply"') && careersApi.includes('result.message !== "OK"') && careersApi.includes('Zoho-enczapikey'), "Careers API validates, limits and delivers applications before confirming receipt");
check(read("app/privacy/page.jsx").includes("Careers applications"), "Privacy notice discloses careers application handling");
check(read("app/luxury-corporate-retreats/page.jsx").includes('id="retreat-brief"') && read("app/luxury-corporate-retreats/page.jsx").includes("Every retreat is designed directly by Maryangel Ajuzieogu") && read("app/luxury-corporate-retreats/page.jsx").includes("Real journeys, documented"), "Corporate retreat page includes the supplied brief anchor, founder note and case-study context");
const passagePage = read("app/passage/page.jsx");
check(passagePage.includes('path: "/passage"') && read("app/sitemap.js").includes('"/passage"') && read("app/components/SiteChrome.jsx").includes('<Link href="/passage">Passage, our publication</Link>'), "Passage is canonical, discoverable and internally linked");
check(passagePage.includes("<FeelingQuiz />") && passagePage.includes("Coming soon") && !passagePage.includes("passage.ryravel.com"), "Passage uses the live arc quiz without publishing unavailable article links");
check(!requestPage.includes('defaultValue="+234"'), "Request page does not assume a Nigerian calling code");
check(requestPage.includes("progressive-summary") && requestPage.includes("journeyContext") && requestPage.includes("preferredCallTime"), "Request page preserves journey and private-call context");
check(requestPage.includes("What happens now") && requestPage.includes("Maryangel reviews the feeling") && requestPage.includes("initial investment direction"), "Request page explains the personal post-enquiry process");
check(requestPage.includes('const [step, setStep]') && requestPage.includes("Step 1 of 3") && requestPage.includes("Step 2 of 3") && requestPage.includes("Final step"), "Request page is a real three-stage progressive form");
check(!requestPage.includes("email-confirmation") && !requestPage.includes("Confirm email address"), "Progressive request form removes the duplicate email field");
check(requestPage.includes("if (step !== 3) return undefined") && requestPage.includes("turnstileMount"), "Turnstile initializes only on the final request stage");
check((requestPage.match(/A Note From The CEO/g) || []).length === 3 && requestPage.includes("Maryangel Ajuzieogu") && requestPage.includes("CEO &amp; Journey Curator") && requestPage.includes("founderNoteRef.current?.showModal()"), "Request flow identifies the CEO and makes her complete note available without lengthening the fixed form");
const globalCss = read("app/globals.css");
check(globalCss.includes(".request-page:not(.request-page-complete) { min-height: calc(100dvh - 64px); }"), "Desktop request flow can scroll when its content needs more room");
check(requestPage.includes('request-page-complete') && globalCss.includes(".request-page-complete { min-height: calc(100dvh - 64px); overflow: visible; }"), "Completed enquiry screen is never clipped by the fixed form viewport");
check(globalCss.includes("html:has(.request-page) .site-footer { display: none; }"), "Focused request flow removes the below-fold site footer");
check(globalCss.includes(".progressive-request { grid-template-columns: minmax(0,1fr)") && globalCss.includes(".progressive-workspace > * { min-width: 0; width: 100%; }") && globalCss.includes("grid-template-columns: minmax(0,1fr) clamp(250px,22vw,320px)"), "Every progressive stage uses one invariant form and summary grid");
check(read("app/lib/delivery-providers.js").includes("RESEND_API_KEY") && read("app/api/enquiries/route.js").includes('deliveryStatement(db, id, "confirmation"'), "Branded guest confirmation email is integrated without blocking submission");
check(read("app/lib/delivery-providers.js").includes("This is an automatic receipt") && read("app/lib/delivery-providers.js").includes("Maryangel Ajuzieogu"), "Automated receipt clearly distinguishes itself from Maryangel's personal response");
check(!read("app/api/enquiries/route.js").includes("emailConfirmation") && read("app/api/enquiries/route.js").includes("Enter a valid email address."), "Enquiry API validates one email address without duplicate confirmation");
check(read("app/lib/delivery-providers.js").includes("curator@updates.ryravel.com"), "Confirmation email sends from the Resend-verified Ryravel subdomain");
check(existsSync(join(root, "app", "components", "JourneyProof.jsx")), "Journey-specific case study proof component exists");
check(read("app/journeys/[slug]/page.jsx").includes("requestHrefFor") && read("app/journeys/[slug]/page.jsx").includes("<JourneyProof"), "Journey pages carry context into enquiries and surface case-study proof");
check(read("app/components/HomepageExperience.jsx").includes("/images/stillness-collection-forest.jpg"), "Homepage Stillness feature uses the supplied collection image");
check(existsSync(join(root, "public", "images", "the-return-river.jpg")), "The Return hero image is deployable");
check(existsSync(join(root, "public", "images", "stillness-collection-forest.jpg")), "Stillness Collection hero image is deployable");
check(read("app/journeys/[slug]/page.jsx").includes("/images/stillness-collection-forest.jpg"), "Stillness Collection uses the supplied forest image");
const returnPage = read("app/the-return/page.jsx");
for (const passage of [
  "Most travel companies sell the departure.",
  "You travel to return to it.",
  "They arrived one way.",
  "The Departure",
  "Written Integration",
  "The Silent",
  "The Return Score",
  "48 hours before",
  "Aggregated results will be published here",
  "No scores are estimated, interpolated, or cherry-picked.",
  "Your return starts",
]) check(returnPage.includes(passage), `The Return retains supplied copy: ${passage}`);
const redirectConfig = read("next.config.mjs");
for (const [source, destination] of [
  ["/tours/stillness", "/journeys/stillness"],
  ["/journeys/renewed", "/journeys/exhausted"],
  ["/journeys/ex11", "/journeys/ex6"],
  ["/journeys/yakushima-silence", "/journeys/ex6"],
]) check(redirectConfig.includes(`source: "${source}", destination: "${destination}", permanent: true`), `${source} has a config-level permanent redirect`);
check(!read("app/sitemap.js").includes("2026-09-14"), "Sitemap does not publish a stale blanket modification date");
check(caseStudies.length === 7, "All seven case studies are in the collection");
check(new Set(caseStudies.map(({ slug }) => slug)).size === caseStudies.length, "Every case study has a unique URL slug");
check(caseStudies.every((study) => study.sections.length === 4 && study.quote && study.description), "Every case study has a complete narrative, testimonial and SEO description");
check(!read("app/case-studies/caseStudies.js").includes("You may not need a better vacation."), "Removed Amara sentence is absent");
check(read("app/case-studies/[slug]/page.jsx").includes('"@type": "Article"'), "Case study pages publish Article structured data");
check(read("app/case-studies/[slug]/page.jsx").includes('"@type": "BreadcrumbList"'), "Case study pages publish breadcrumb structured data");
check(read("app/case-studies/page.jsx").includes('"@type": "ItemList"'), "Case study index publishes the complete ItemList");
check(read("app/journeys/page.jsx").includes('"@type": "ItemList"'), "Journey index publishes a machine-readable ItemList");
check(read("app/journeys/[slug]/page.jsx").includes('"@type": "TouristTrip"'), "Journey pages publish TouristTrip structured data");
const reset = journeys.find((journey) => journey.slug === "the-reset");
const exhausted = arcs.find((arc) => arc.id === "exhausted");
check(Boolean(reset) && reset.arc === "exhausted" && reset.nights === 5 && reset.days === 6, "The Reset is a first-class five-night Exhausted journey");
check(exhausted?.intro.startsWith("Four restorative journeys"), "Exhausted Collection introduction matches its four journeys");
check(existsSync(join(root, "public", "journeys", "the-reset", "zanzibar-beach.jpg")) && existsSync(join(root, "public", "journeys", "the-reset", "wellness-treatment.jpg")), "Both supplied Reset images are deployable");
const resetPage = read("app/journeys/[slug]/ResetJourney.jsx");
for (const passage of ["I have never once shown up late", "You Are Here Now", "The Body Remembers", "The Island as Teacher", "Sand, Sky, Nothing Else", "The Morning You Didn't Expect", "Late Checkout. The Return Begins.", "Night 5 · Day 6 departure", "Nobody is grading how well you rest", "I have spent my life trying to be the best student"]) check(resetPage.includes(passage), `The Reset retains supplied copy and accurate duration: ${passage}`);
check(reset.faqs.length >= 4 && reset.availableMonths.length === 12 && resetPage.includes("JourneyAvailability") && resetPage.includes("JourneyProofSection") && resetPage.includes("ExhaustedAlternatives") && resetPage.includes("Request a private call"), "The Reset has season, availability, proof, FAQ and related-journey parity");
check(read("app/journeys/[slug]/page.jsx").includes('slug === "the-reset" ? <ResetJourney journey={journey} />'), "The Reset resolves to its complete journey page");
const kimbilio = journeys.find((journey) => journey.slug === "kimbilio");
const stillness = arcs.find((arc) => arc.id === "stillness");
check(Boolean(kimbilio) && kimbilio.arc === "stillness" && kimbilio.nights === 4, "Kimbilio is a first-class Stillness Collection journey");
check(stillness?.intro.startsWith("Seven wilderness journeys") && journeys.filter((journey) => journey.arc === "stillness").length === 7, "Stillness Collection introduction matches its seven journeys");
const calvingSeason = journeys.find((journey) => journey.slug === "calving-season");
check(Boolean(calvingSeason) && calvingSeason.arc === "disconnected" && calvingSeason.nights === 6 && calvingSeason.days === 7, "Calving Season is the six-night launched Disconnected journey");
check(existsSync(join(root, "public", "journeys", "calving-season", "southern-serengeti-aerial.webp")) && existsSync(join(root, "public", "journeys", "calving-season", "camp-hospitality.webp")), "Both supplied Calving Season images are deployable");
const calvingPage = read("app/journeys/[slug]/CalvingSeasonJourney.jsx");
for (const passage of ["The World Falls Away", "The Plains in Full Life", "Ndutu, the Heart of the Calving", "The Hunt and the Birth", "The Morning You Don't Expect", "A woman with a camera", "The Crater", "Last Morning. The Return.", "I've spent years making everything lighter"]) check(calvingPage.includes(passage), `Calving Season retains supplied copy: ${passage}`);
check(calvingSeason.faqs.length >= 4 && calvingPage.includes("JourneyAvailability") && calvingPage.includes("JourneyFaqs") && calvingPage.includes('/journeys/disconnected') && !calvingPage.includes("JourneyProofSection") && !calvingPage.includes("StillnessAlternatives") && calvingPage.includes("Request a private call"), "Calving Season has Disconnected navigation and planning without unrelated case-study proof");
check(journeys.filter((journey) => journey.arc === "disconnected").length === 3 && read("app/journeys/JourneysExperience.jsx").includes('journey.arc === "disconnected"') && !read("app/journeys/[slug]/JourneyPlanning.jsx").includes('"calving-season"') && !read("app/journeys/[slug]/JourneyPlanning.jsx").includes('"calving-isolation"') && !read("app/journeys/[slug]/JourneyPlanning.jsx").includes('"full-calving-arc"'), "All three calving journeys appear only in the Disconnected catalogue and not Stillness alternatives");
check(read("app/journeys/[slug]/page.jsx").includes('cards.length === 1 ? "journey" : "journeys"') && read("app/journeys/[slug]/page.jsx").includes('arc.id !== "disconnected" && <JourneyProof'), "Disconnected arc uses singular journey language and omits unrelated case-study proof");
const calvingIsolation = journeys.find((journey) => journey.slug === "calving-isolation");
check(Boolean(calvingIsolation) && calvingIsolation.arc === "disconnected" && calvingIsolation.nights === 7 && calvingIsolation.days === 8, "Calving Maximum Isolation is a first-class seven-night Disconnected journey");
check(existsSync(join(root, "public", "journeys", "calving-isolation", "safari-drive-at-sunset.webp")) && existsSync(join(root, "public", "journeys", "calving-isolation", "guided-nature-walk.webp")), "Both supplied Calving Maximum Isolation images are deployable");
const calvingIsolationPage = read("app/journeys/[slug]/CalvingIsolationJourney.jsx");
for (const passage of ["I plan. That's the honest version", "Land &amp; Strip Back", "The Full Ecosystem", "The Fly Camp", "On Foot in the Calving Plains", "The Morning After", "Chosen Day", "Close &amp; Carry", "Last Morning. The Return.", "Standing in the middle of the herd"]) check(calvingIsolationPage.includes(passage), `Calving Maximum Isolation retains supplied copy: ${passage}`);
check(calvingIsolation.faqs.length >= 4 && calvingIsolationPage.includes("JourneyAvailability") && calvingIsolationPage.includes("JourneyFaqs") && calvingIsolationPage.includes('/journeys/disconnected') && !calvingIsolationPage.includes("JourneyProofSection") && !calvingIsolationPage.includes("StillnessAlternatives") && calvingIsolationPage.includes("Request a private call"), "Calving Maximum Isolation has Disconnected navigation and planning without unrelated case-study proof");
const fullCalvingArc = journeys.find((journey) => journey.slug === "full-calving-arc");
check(Boolean(fullCalvingArc) && fullCalvingArc.arc === "disconnected" && fullCalvingArc.nights === 9 && fullCalvingArc.days === 10, "The Full Calving Arc is a first-class nine-night Disconnected journey");
check(existsSync(join(root, "public", "journeys", "full-calving-arc", "camp-fire-on-plains.webp")) && existsSync(join(root, "public", "journeys", "full-calving-arc", "guided-plains-walk.webp")), "Both supplied Full Calving Arc images are deployable");
const fullCalvingArcPage = read("app/journeys/[slug]/FullCalvingArcJourney.jsx");
for (const passage of ["I've been going through the motions", "Land &amp; Open", "The Serengeti Opens", "Ndutu Immersion", "The Migration in Golden Light", "Off the Grid", "Walking into the Birth", "Descend &amp; Reconnect", "Into the Caldera", "The Maasai Morning. The Return.", "Standing inside the herd"]) check(fullCalvingArcPage.includes(passage), `The Full Calving Arc retains supplied copy: ${passage}`);
check(fullCalvingArc.faqs.length >= 4 && fullCalvingArcPage.includes("JourneyAvailability") && fullCalvingArcPage.includes("JourneyFaqs") && fullCalvingArcPage.includes('/journeys/disconnected') && !fullCalvingArcPage.includes("JourneyProofSection") && !fullCalvingArcPage.includes("StillnessAlternatives") && fullCalvingArcPage.includes("Request a private call"), "The Full Calving Arc has Disconnected navigation and planning without unrelated case-study proof");
check(existsSync(join(root, "public", "journeys", "kimbilio", "katavi-sunset.jpg")) && existsSync(join(root, "public", "journeys", "kimbilio", "katavi-floodplain.jpg")), "Both supplied Katavi images are deployable");
const kimbilioPage = read("app/journeys/[slug]/KimbilioJourney.jsx");
for (const passage of ["Nobody has said no to me in about a decade.", "The box arrived", "The Signature Moment", "Usiku · The Night Drive", "You never have to", "One camp. No alternative offered, on purpose.", "Thirty days", "June through October.", "One decision that", "I did not come here to be found."]) check(kimbilioPage.includes(passage), `Kimbilio retains supplied copy: ${passage}`);
check(read("app/journeys/[slug]/page.jsx").includes("journey.images.map") && !read("app/journeys/[slug]/page.jsx").includes("subTrip:") && !read("app/journeys/[slug]/page.jsx").includes("schema.org/InStock"), "Journey schema includes real imagery without fabricated daily trips or stock availability");
check(read("app/sitemap.js").includes("journey.images") && read("app/sitemap.js").includes("study.image") && !read("app/sitemap.js").includes("changeFrequency") && !read("app/sitemap.js").includes("priority"), "Sitemap includes available imagery and omits ignored freshness and priority hints");
check(read("app/seo.js").includes('legalName: "Tourvana Inc"') && read("app/seo.js").includes('streetAddress: "2261 Market St"'), "Organization identity matches the published booking and privacy notices");
check(read("worker.js").includes("url.hostname === 'www.ryravel.com'") && read("worker.js").includes("Response.redirect(url.toString(), 301)"), "WWW requests redirect to the canonical hostname");
check(read("app/reviews/page.jsx").includes("words from Ryravel travellers") && read("app/reviews/page.jsx").includes("surnames are abbreviated"), "Genuine traveller reviews explain abbreviated attribution");
check(read("app/journeys/[slug]/page.jsx").includes('"@type": "FAQPage"') && kimbilio.faqs.length >= 4, "Kimbilio publishes visible planning answers as FAQ structured data");
check(kimbilioPage.includes("JourneyAvailability") && kimbilioPage.includes("Request a private call") && kimbilioPage.includes("JourneyProofSection") && kimbilioPage.includes("StillnessAlternatives"), "Kimbilio has availability, private-call, proof and related-journey conversion paths");
const kimya = journeys.find((journey) => journey.slug === "kimya");
check(Boolean(kimya) && kimya.arc === "stillness" && kimya.nights === 4, "Kimya is a first-class Stillness Collection journey");
check(existsSync(join(root, "public", "journeys", "kimya", "rubondo-island.jpg")) && existsSync(join(root, "public", "journeys", "kimya", "rubondo-birds.jpg")), "Both supplied Rubondo images are deployable");
const kimyaPage = read("app/journeys/[slug]/KimyaJourney.jsx");
for (const passage of ["My apartment has a white noise machine", "Not burned out.", "The Crossing", "The First Silence", "The Signature Moment", "The Listening", "The Middle of the Lake", "Hearing Yourself Again", "The Kimya Rule", "One camp, on an island with no road in.", "A silence you don", "I didn&apos;t know how loud my life was."]) check(kimyaPage.includes(passage), `Kimya retains supplied copy: ${passage}`);
check(kimyaPage.includes("Is Kimya for you?") && kimyaPage.includes("What happens next") && kimyaPage.includes("A curator responds personally"), "Kimya includes qualification, reassurance and next-step conversion paths");
check(kimya.availableMonths.length === 10 && kimya.faqs.length >= 4 && kimyaPage.includes("JourneyAvailability") && kimyaPage.includes("Request a private call") && kimyaPage.includes("JourneyProofSection") && kimyaPage.includes("StillnessAlternatives"), "Kimya has season, availability, private-call, proof, FAQ and related-journey parity");
check(read("app/journeys/[slug]/JourneyPlanning.jsx").includes('name="start-date"') && read("app/journeys/[slug]/JourneyPlanning.jsx").includes('name="party"'), "Stillness availability checks preserve dates and party size in the enquiry handoff");
const kupona = journeys.find((journey) => journey.slug === "kupona");
check(Boolean(kupona) && kupona.arc === "stillness" && kupona.nights === 4 && kupona.destination.includes("Zimbabwe"), "Kupona is a first-class Stillness Collection journey");
check(existsSync(join(root, "public", "journeys", "kupona", "matetsi-river-suite.jpg")) && existsSync(join(root, "public", "journeys", "kupona", "zambezi-boat-aerial.jpg")), "Both supplied Matetsi images are deployable");
const kuponaPage = read("app/journeys/[slug]/KuponaJourney.jsx");
for (const passage of ["I&apos;ve been running a clinic", "Not looking for adventure.", "The Landing", "Water, Not Walls", "The Long Middle", "Strength Returns", "The Kupona Principle", "One reserve, 15 kilometres of river", "January through March.", "What&apos;s depleted", "I didn&apos;t come here to be fixed."]) check(kuponaPage.includes(passage), `Kupona retains supplied copy: ${passage}`);
check(kupona.availableMonths.length === 3 && kupona.faqs.length >= 4 && kuponaPage.includes("JourneyAvailability") && kuponaPage.includes("Request a private call") && kuponaPage.includes("JourneyProofSection") && kuponaPage.includes("StillnessAlternatives"), "Kupona has season, availability, private-call, proof, FAQ and related-journey parity");
const runyararo = journeys.find((journey) => journey.slug === "runyararo");
check(Boolean(runyararo) && runyararo.arc === "stillness" && runyararo.nights === 4 && runyararo.destination.includes("Hwange"), "Runyararo is a first-class Stillness Collection journey");
check(existsSync(join(root, "public", "journeys", "runyararo", "hwange-sunset.webp")) && existsSync(join(root, "public", "journeys", "runyararo", "hwange-leopard.webp")), "Both supplied Hwange images are deployable");
const runyararoPage = read("app/journeys/[slug]/RunyararoJourney.jsx");
for (const passage of ["I&apos;ve done the spa weekend", "Functional.", "Never at peace.", "The Long Way In", "The Veld Goes Quiet", "The Middle of Nowhere", "Peace Is a Place", "The Runyararo Principle", "Seven tents.", "January through March.", "A location the noise can&apos;t reach.", "The noise was never really coming from outside."]) check(runyararoPage.includes(passage), `Runyararo retains supplied copy: ${passage}`);
check(runyararo.availableMonths.length === 3 && runyararo.faqs.length >= 4 && runyararoPage.includes("JourneyAvailability") && runyararoPage.includes("Request a private call") && runyararoPage.includes("JourneyProofSection") && runyararoPage.includes("StillnessAlternatives"), "Runyararo has season, availability, private-call, proof, FAQ and related-journey parity");
const utalala = journeys.find((journey) => journey.slug === "utalala");
check(Boolean(utalala) && utalala.arc === "stillness" && utalala.nights === 4 && utalala.destination.includes("South Luangwa"), "Utalala is a first-class Stillness Collection journey");
check(["south-luangwa-scops-owl.webp", "south-luangwa-hippos.jpg", "south-luangwa-dew.webp"].every((image) => existsSync(join(root, "public", "journeys", "utalala", image))), "All three supplied Utalala images are deployable");
const utalalaPage = read("app/journeys/[slug]/UtalalaJourney.jsx");
for (const passage of ["watch that tells me my sleep score", "Fit enough to walk.", "The Last Road", "The First Walk", "Walking Further", "Stillness, Kept", "The Utalala Principle", "small camp under ancient mahogany trees", "May through November.", "Stillness you earn on foot.", "I know how to measure whether I rested."]) check(utalalaPage.includes(passage), `Utalala retains supplied copy: ${passage}`);
check(utalala.availableMonths.length === 7 && utalala.faqs.length >= 5 && utalalaPage.includes("JourneyAvailability") && utalalaPage.includes("Request a private call") && utalalaPage.includes("JourneyProofSection") && utalalaPage.includes("StillnessAlternatives"), "Utalala has season, availability, private-call, proof, FAQ and related-journey parity");
const journeyPlanning = read("app/journeys/[slug]/JourneyPlanning.jsx");
check(journeyPlanning.includes(".slice(0, 3)") && journeyPlanning.includes("Explore the complete Stillness Collection"), "New Stillness tours show three alternatives and one complete-collection path");
check(journeyPlanning.includes("journey.image") && journeyPlanning.includes("journey.imageAlt") && journeyPlanning.includes("relatedCard"), "Related Stillness journeys use accessible image-led cards");
const homepage = read("app/components/HomepageExperience.jsx");
check(homepage.includes('href="/journeys/stillness"') && !homepage.includes('href="/journeys/kimbilio"') && !homepage.includes('href="/journeys/kimya"') && !homepage.includes('href="/journeys/kupona"') && !homepage.includes('href="/journeys/runyararo"') && !homepage.includes('href="/journeys/utalala"'), "Homepage Stillness feature uses one general collection link without individual tour links");
check(homepage.includes('className="stillness-word"') && homepage.includes('>Stillness</h2>') && !homepage.includes("You did not come here to see more.") && !homepage.includes("Private journeys shaped around silence"), "Homepage Stillness feature contains only the faint title and collection action");
const siteCss = ["app/globals.css", "app/homepage.css", "app/journeys/[slug]/KimbilioJourney.module.css", "app/case-studies/case-studies.css", "app/the-return/return.module.css"].map(read).join("\n");
check(read("app/globals.css").includes('--font-sans: "Inter"') && read("app/globals.css").includes('--font-serif: "Playfair Display"'), "Ryravel typography tokens use the homepage Inter and Playfair families");
check(!/font-family:\s*(?:Georgia|Arial|"Outfit")/i.test(siteCss), "Public page styles contain no competing hard-coded font families");
check(read("app/globals.css").includes(".restoration-page") && read("app/globals.css").includes("font-family: var(--font-sans)") && read("app/journeys/[slug]/KimbilioJourney.module.css").includes("font-family: var(--font-sans)"), "Legacy and current journey templates share the canonical body font");
check(read("app/private-bespoke/page.jsx").includes('"@type": "Service"'), "Private travel page publishes Service structured data");
check(existsSync(join(root, "public", "626d871d-6631-466f-ae78-7efafa06cb1e.txt")), "IndexNow ownership key is publicly deployable");
check(existsSync(join(root, "app", "destinations", "tanzania", "page.jsx")), "Tanzania destination landing page exists");
check(existsSync(join(root, "app", "destinations", "zanzibar", "page.jsx")), "Zanzibar destination landing page exists");
check(read("app/sitemap.js").includes("/destinations/tanzania") && read("app/sitemap.js").includes("/destinations/zanzibar"), "Destination landing pages are in the sitemap");
for (const route of ["policies", "terms", "cancellations", "travel-information", "privacy", "cookies"]) {
  check(existsSync(join(root, "app", route, "page.jsx")) && read("app/sitemap.js").includes(`"/${route}"`), `${route} policy page is published and discoverable`);
}
check(read("app/terms/page.jsx").includes("50%") && read("app/terms/page.jsx").includes("Tourvana Inc") && read("app/cancellations/page.jsx").includes("30–44"), "Booking terms reflect operator, deposit and cancellation schedule");
const trustLayer = read("app/components/JourneyTrustLayer.jsx");
const publishedJourneyTemplates = ["page", "ExhaustedRestoration", "ExhaustedRestorationSix", "ExhaustedRestorationNine", "ResetJourney", "CalvingSeasonJourney", "CalvingIsolationJourney", "FullCalvingArcJourney", "KimbilioJourney", "KimyaJourney", "KuponaJourney", "RunyararoJourney", "UtalalaJourney"];
check(publishedJourneyTemplates.every((name) => { const source = read(`app/journeys/[slug]/${name}.jsx`); return source.includes("<JourneyPricingNote />") && source.includes("<JourneyTrustLayer />"); }), "Every published journey template places pricing disclosure and booking trust beside the investment");
check(trustLayer.includes("50% deposit") && trustLayer.includes("30 days before departure") && trustLayer.includes("within 45 days") && trustLayer.includes("24/7 support") && trustLayer.includes("/cancellations") && trustLayer.includes("visa fees") && trustLayer.includes("supplier"), "Journey trust layer covers payment, changes, support, add-ons and suppliers");
check(read("app/terms/page.jsx").includes("service agreement") && read("app/terms/page.jsx").includes("cleared payment") && read("app/terms/page.jsx").includes("30 days before departure") && read("app/terms/page.jsx").includes("within 45 days") && read("app/cancellations/page.jsx").includes("until 15 days"), "Booking and amendment terms match the new published timeline");
check(read("app/components/SiteChrome.jsx").includes("marketingConsent !== true") && !read("app/components/SiteChrome.jsx").includes("<noscript>"), "Marketing tag waits for consent and has no unconditional fallback");
check(read("app/components/SiteChrome.jsx").includes('href="/policies"') && requestPage.includes('href="/privacy"') && read("app/journeys/[slug]/page.jsx").includes("journey-booking-note"), "Booking reassurance is linked from footer, request and journey pricing");
check(!/student visa|study abroad|work permit|airline ticket/i.test(["app/components/SiteChrome.jsx", "app/policies/page.jsx", "app/terms/page.jsx", "app/travel-information/page.jsx"].map(read).join("\n")), "Current booking pages do not promote retired service lines");
check(!read("app/data.js").includes('slug: "ex11"'), "Duplicate eleven-night journey record is removed");
for (const legacyPath of ["/contact", "/contact-us", "/forms", "/services", "/about-us"]) {
  check(read("next.config.mjs").includes(`source: "${legacyPath}"`), `Legacy root URL ${legacyPath} has a permanent redirect`);
}
for (const brokenPath of ["/journeys/st7", "/journeys/di6", "/journeys/pu5", "/journeys/pu7"]) {
  check(!read("app/components/HomepageExperience.jsx").includes(brokenPath), `Homepage no longer links to missing ${brokenPath}`);
}

const legacyLuxury = await legacyRedirects.fetch(new Request("https://blog.ryravel.com/zanzibar-luxury-resorts-2026-new-hotel-openings-private-island-retreats/"));
check(legacyLuxury.status === 301 && legacyLuxury.headers.get("location") === "https://ryravel.com/destinations/zanzibar", "Relevant retired blog authority redirects to Zanzibar");
const legacyIrrelevant = await legacyRedirects.fetch(new Request("https://blog.ryravel.com/how-to-apply-for-a-netherlands-tourist-visa/"));
check(legacyIrrelevant.status === 410 && legacyIrrelevant.headers.get("x-robots-tag")?.includes("noindex"), "Irrelevant retired blog content returns 410 and noindex");

check(requestPage.includes('<h1 className="kicker">Plan my journey</h1>'), "Request page retains an accessible H1 without changing the approved layout");
check(requestPage.includes('if (step < 3) { continueRequest(); return; }'), "Enter advances intermediate form stages instead of submitting prematurely");
check(requestPage.includes('event?.preventDefault();') && requestPage.includes('key="continue"') && requestPage.includes('key="submit"'), "Continue cannot turn its own click into a final-stage submission");
check(requestPage.includes('image: selectedJourney?.image || ""'), "Request image comes from the published catalogue, not an arbitrary query URL");
check(read("app/components/SiteChrome.jsx").includes('inert={!menuOpen}') && read("app/components/SiteChrome.jsx").includes('aria-expanded={menuOpen}'), "Closed mobile navigation is not keyboard focusable and exposes its expanded state");
const passageArticle = read("app/passage/transformational-travel-vs-wellness-retreat/page.jsx");
const passageInventory = read("app/passage/articles.js");
check(read("app/passage/page.jsx").includes('href="/passage/transformational-travel-vs-wellness-retreat"') && passageInventory.includes('"/passage/transformational-travel-vs-wellness-retreat"'), "Published Passage essay is linked and in the sitemap");
check(existsSync(join(root, "public", "images", "passage-transformational-wellness.jpg")) && passageArticle.includes('alt="Aerial view of a textured forest canopy"'), "Passage essay uses supplied image with descriptive alt text");
check(passageArticle.includes('"@type": "Article"') && passageArticle.includes('datePublished: "2026-10-25"') && passageArticle.includes('dateModified: "2026-10-28"'), "Passage essay publishes dated Article schema");
check(passageArticle.includes("2025 meta-analysis of 32 studies") && passageArticle.includes("separately quoted add-ons") && !passageArticle.includes("12 min read"), "Passage essay corrects research and service claims");
check(!read("app/components/SiteChrome.jsx").includes("isPassagePage") && read("app/passage/page.jsx").includes('aria-label="Passage sections"') && passageArticle.includes('aria-label="Passage sections"'), "Passage pages retain the shared Ryravel header and footer with publication branding inside");
const vacationArticle = read("app/passage/why-your-last-vacation-did-not-help-you-feel-rested/page.jsx");
check(read("app/passage/page.jsx").includes('href="/passage/why-your-last-vacation-did-not-help-you-feel-rested"') && passageInventory.includes('"/passage/why-your-last-vacation-did-not-help-you-feel-rested"'), "Second Passage essay is linked and in the sitemap");
check(existsSync(join(root, "public", "images", "passage-vacation-rested.jpg")) && vacationArticle.includes('alt="A pale frog resting on a green lily pad over dark water"'), "Second Passage essay uses its supplied image with descriptive alt text");
check(vacationArticle.includes('"@type": "Article"') && vacationArticle.includes('datePublished: "2026-11-03"') && vacationArticle.includes('aria-label="Passage sections"'), "Second Passage essay has dated Article schema and the established publication header");
check(vacationArticle.includes("91 and 99 people") && vacationArticle.includes("occupational phenomenon") && vacationArticle.includes("Journeys start at $5,000 USD"), "Second Passage essay corrects research interpretation and retains journey pricing");
const serviceArticle = read("app/passage/how-to-choose-a-transformational-travel-service-in-2027/page.jsx");
check(read("app/passage/page.jsx").includes('href="/passage/how-to-choose-a-transformational-travel-service-in-2027"') && passageInventory.includes('"/passage/how-to-choose-a-transformational-travel-service-in-2027"'), "Third Passage essay is linked and in the sitemap");
check(existsSync(join(root, "public", "images", "passage-choose-service-2027.jpg")) && serviceArticle.includes('alt="Two people paddling a canoe through a dark waterway bordered by green vegetation"'), "Third Passage essay uses its supplied image with descriptive alt text");
check(serviceArticle.includes('"@type": "Article"') && serviceArticle.includes('datePublished: "2026-11-03"') && serviceArticle.includes('aria-label="Passage sections"'), "Third Passage essay has dated Article schema and the established publication header");
check(serviceArticle.includes("ICEERS review of media-reported deaths") && serviceArticle.includes("national implementation still to follow") && serviceArticle.includes('href="/passage#feeling-quiz"'), "Third Passage essay qualifies safety and legal claims and links to the actual quiz");
const burnoutArticle = read("app/passage/how-long-does-burnout-recovery-take/page.jsx");
check(read("app/passage/page.jsx").includes('href="/passage/how-long-does-burnout-recovery-take"') && passageInventory.includes('"/passage/how-long-does-burnout-recovery-take"'), "Fourth Passage essay is linked and in the sitemap");
check(existsSync(join(root, "public", "images", "passage-burnout-recovery.jpg")) && burnoutArticle.includes('alt="People in a canoe crossing sunlit wetlands at dusk"'), "Fourth Passage essay uses supplied image with descriptive alt text");
check(burnoutArticle.includes('"@type": "Article"') && burnoutArticle.includes('datePublished: "2026-11-04"') && burnoutArticle.includes('aria-label="Passage sections"'), "Fourth Passage essay has dated Article schema and the established publication header");
check(burnoutArticle.includes("a journey is not treatment") && burnoutArticle.includes("neither result predicts") && burnoutArticle.includes("World Health Organization"), "Fourth Passage essay separates holiday relief from clinical recovery and does not sell treatment");
for (const [number, slug, asset] of [
  ["Fifth", "what-are-the-signs-of-burnout", "passage-signs-of-burnout.webp"],
  ["Sixth", "when-a-senior-leader-burns-out", "passage-senior-leader-burnout.jpg"],
  ["Seventh", "why-doesnt-a-vacation-fix-executive-burnout", "passage-executive-vacation.webp"],
  ["Eighth", "burnout-recovery-retreat-for-executives", "passage-executive-retreat.jpg"],
]) {
  const article = read(`app/passage/${slug}/page.jsx`);
  check(read("app/passage/page.jsx").includes(`href="/passage/${slug}"`) && passageInventory.includes(`"/passage/${slug}"`), `${number} Passage essay is linked and in the sitemap`);
  check(existsSync(join(root, "public", "images", asset)) && article.includes('aria-label="Passage sections"') && article.includes('datePublished: "2026-11-04"'), `${number} Passage essay uses the supplied image, Article schema and established publication header`);
  check(article.includes("not treatment") || article.includes("not a diagnosis"), `${number} Passage essay distinguishes travel from medical treatment`);
}
const restorationStory = read("app/passage/signs-you-need-a-restoration-trip/page.jsx");
check(read("app/passage/page.jsx").includes('href="/passage/signs-you-need-a-restoration-trip"') && passageInventory.includes('"/passage/signs-you-need-a-restoration-trip"'), "Ninth Passage story is linked and in the sitemap");
check(existsSync(join(root, "public/images/passage-restoration-story.jpg")) && restorationStory.includes('alt="A small frog peeking through sunlit reeds"') && restorationStory.includes('datePublished: "2026-11-13"'), "Ninth Passage story uses the supplied photograph and dated Article schema");
check(restorationStory.includes("The Restoration · Story 09") && !restorationStory.includes("Frequently asked questions") && !restorationStory.includes("const faqs"), "Ninth Passage article is presented as a story, not a guide or FAQ");
check(restorationStory.includes("not independent evidence") && restorationStory.includes("travel should not replace assessment"), "Ninth Passage story distinguishes a traveller account from medical evidence");
const unleashingStory = read("app/passage/signs-you-need-an-adventure/page.jsx");
check(read("app/passage/page.jsx").includes('href="/passage/signs-you-need-an-adventure"') && passageInventory.includes('"/passage/signs-you-need-an-adventure"'), "Tenth Passage story is linked and in the sitemap");
check(existsSync(join(root, "public/images/passage-unleashing-story.jpg")) && unleashingStory.includes('alt="A herd of buffalo moving through grassland in warm morning light"') && unleashingStory.includes('datePublished: "2026-11-13"'), "Tenth Passage story uses the supplied photograph and dated Article schema");
check(unleashingStory.includes("The Unleashing · Story 10") && !unleashingStory.includes("Frequently asked questions") && !unleashingStory.includes("const faqs"), "Tenth Passage article is presented as an Unleashing story, not a guide or FAQ");
check(unleashingStory.includes("not a reported guest itinerary") && unleashingStory.includes("travel is not treatment"), "Tenth Passage story distinguishes an illustrative scene and travel from treatment");
const reawakeningStory = read("app/passage/does-your-relationship-need-a-couples-getaway/page.jsx");
check(read("app/passage/page.jsx").includes('href="/passage/does-your-relationship-need-a-couples-getaway"') && passageInventory.includes('"/passage/does-your-relationship-need-a-couples-getaway"'), "Eleventh Passage story is linked and in the sitemap");
check(existsSync(join(root, "public/images/passage-reawakening-story.jpg")) && reawakeningStory.includes('alt="Two people walking together beneath trees in warm evening light"') && reawakeningStory.includes('datePublished: "2026-11-13"'), "Eleventh Passage story uses the supplied photograph and dated Article schema");
check(reawakeningStory.includes("The Reawakening · Story 11") && !reawakeningStory.includes("Frequently asked questions") && !reawakeningStory.includes("const faqs"), "Eleventh Passage article is a Reawakening story, not a guide or FAQ");
check(reawakeningStory.includes("illustrative, not client accounts") && reawakeningStory.includes("not a couples therapist"), "Eleventh Passage story separates illustration and travel from clinical relationship support");
const retreatAfterLayoffs = read("app/passage/should-you-hold-a-company-retreat-after-layoffs/page.jsx");
check(read("app/passage/page.jsx").includes('href="/passage/should-you-hold-a-company-retreat-after-layoffs"') && passageInventory.includes('"/passage/should-you-hold-a-company-retreat-after-layoffs"'), "Twelfth Passage essay is linked and in the sitemap");
check(existsSync(join(root, "public/images/passage-company-retreat-after-layoffs.jpg")) && retreatAfterLayoffs.includes('alt="Elephants crossing a grassy landscape beneath a wide blue sky"') && retreatAfterLayoffs.includes('datePublished: "2026-12-28"'), "Twelfth Passage essay uses the supplied photograph and dated Article schema");
check(retreatAfterLayoffs.includes("The Restoration · Essay 12") && retreatAfterLayoffs.includes('genre: "Essay"') && !retreatAfterLayoffs.includes("const faqs"), "Twelfth Passage article is an essay, not a guide or FAQ");
check(retreatAfterLayoffs.includes("editorial judgment, not a research-backed deadline") && retreatAfterLayoffs.includes("not a fixed-price cure"), "Twelfth Passage essay qualifies timing and retreat pricing claims");
check(retreatAfterLayoffs.includes('href="/luxury-corporate-retreats"') && !retreatAfterLayoffs.includes('href="/corporate-retreats"'), "Twelfth Passage essay links to the published corporate retreat page");
check(read("app/passage/page.jsx").includes("Latest · The Restoration · Essay 12") && read("app/passage/passage.module.css").includes(".featuredPhoto { background: url('/images/passage-company-retreat-after-layoffs.jpg')") && read("app/passage/page.jsx").includes("The Category · Essay 01"), "Latest Passage essay is featured while Essay 01 remains in the archive");
check(read("app/sitemap.js").includes("passageArticles.map") && read("app/sitemap.js").includes("lastModified: article.modified") && read("app/sitemap.js").includes("images: [absoluteUrl(article.image)]"), "Passage sitemap entries expose article dates and images");
check(read("app/passage/page.jsx").includes("buildPassageCollectionSchema") && read("app/passage/schema.js").includes('"@type": "BreadcrumbList"') && read("app/passage/schema.js").includes('"@type": "ItemList"'), "Passage pages expose connected publication and breadcrumb schema");
check(read("app/llms.txt/route.js").includes("passageArticles.map"), "Optional AI reading guide lists the published Passage articles");
check(passageArticles.length === 12 && new Set(passageArticles.map(({ path }) => path)).size === 12, "Passage inventory contains twelve unique published articles");
const collectionGraph = buildPassageCollectionSchema()["@graph"];
check(collectionGraph.find((node) => node["@type"] === "ItemList")?.itemListElement.length === passageArticles.length, "Passage collection schema lists every published article");
check(collectionGraph.find((node) => node["@type"] === "ItemList")?.itemListElement[0]?.url === "https://ryravel.com/passage/should-you-hold-a-company-retreat-after-layoffs", "Passage collection schema puts the latest featured essay first");
for (const article of passageArticles) {
  const source = read(`app${article.path}/page.jsx`);
  const url = `https://ryravel.com${article.path}`;
  const graph = buildPassageSchema({ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: "Test description", image: `https://ryravel.com${article.image}`, datePublished: article.modified, dateModified: article.modified, mainEntityOfPage: url })["@graph"];
  check(source.includes(`const path = "${article.path}"`) && source.includes(`const hero = "${article.image}"`) && source.includes(`dateModified: "${article.modified}"`) && existsSync(join(root, "public", article.image.slice(1))), `Passage inventory matches source, image and date: ${article.path}`);
  check(source.includes("buildPassageSchema(schema)") && graph.find((node) => node["@type"] === "Article")?.author["@id"] === "https://ryravel.com/about#maryangel" && graph.find((node) => node["@type"] === "BreadcrumbList")?.itemListElement.length === 3, `Passage article connects author, publication and breadcrumbs: ${article.path}`);
  check(graph.find((node) => node["@type"] === "Article")?.articleSection === article.section, `Passage article section matches inventory: ${article.path}`);
}
const failures = assertions.filter(({ condition }) => !condition);
for (const { condition, message } of assertions) console.log(`${condition ? "PASS" : "FAIL"} ${message}`);
if (failures.length) process.exit(1);
