import { absoluteUrl } from "../seo";
import FeelingArcQuiz from "./FeelingArcQuiz";
import "./editorial-source.css";

function plainText(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#(?:39|x27);/gi, "'").replace(/\s+/g, " ").trim();
}

function faqFromMarkup(markup) {
  return [...markup.matchAll(/<details\b[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/gi)]
    .map(([, question, answer]) => ({ "@type": "Question", name: plainText(question.replace(/<span[^>]*>\+<\/span>/gi, "")), acceptedAnswer: { "@type": "Answer", text: plainText(answer) } }));
}

export default function EditorialSourcePage({ source, path, service }) {
  const markup = source.markup.replace(/<div class="crumb">[\s\S]*?<\/div>/g, "");
  const parts = markup.split("__RYRAVEL_FEELING_QUIZ__");
  const structuredData = [];
  if (path === "/about") structuredData.push({ "@context": "https://schema.org", "@type": "AboutPage", "@id": `${absoluteUrl(path)}#about`, url: absoluteUrl(path), name: "Our approach", about: { "@id": "https://ryravel.com/#organization" }, mainEntity: { "@type": "Person", name: "Maryangel Ajuzieogu", url: absoluteUrl("/about#curators"), worksFor: { "@id": "https://ryravel.com/#organization" } } });
  if (service) {
    structuredData.push({ "@context": "https://schema.org", "@type": "Service", "@id": `${absoluteUrl(path)}#service`, name: service.title, serviceType: service.title, description: source.description, url: absoluteUrl(path), provider: { "@id": "https://ryravel.com/#organization" }, areaServed: { "@type": "Place", name: "Worldwide" }, audience: { "@type": "Audience", audienceType: service.audience }, availableChannel: { "@type": "ServiceChannel", serviceUrl: absoluteUrl("/request") } });
  }
  structuredData.push({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, ...(service ? [{ "@type": "ListItem", position: 2, name: "Travel styles", item: absoluteUrl("/travel-styles") }] : []), { "@type": "ListItem", position: service ? 3 : 2, name: source.title.replace(/ · Ryravel$/, ""), item: absoluteUrl(path) }] });
  const faq = faqFromMarkup(source.markup);
  if (faq.length) structuredData.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq });
  const scopedCss = `@scope (.ryravel-source-page) { ${source.css} }`;
  return <main className="ryravel-source-page">
    {structuredData.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
    <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
    <div dangerouslySetInnerHTML={{ __html: parts[0] }} />
    {parts.length > 1 && <><FeelingArcQuiz /><div dangerouslySetInnerHTML={{ __html: parts[1] }} /></>}
  </main>;
}
