import Link from "next/link";
import { journeyFor } from "../../data";
import JourneyProof from "../../components/JourneyProof";
import styles from "./KimbilioJourney.module.css";

function hiddenJourneyFields(journey) {
  return <>
    <input type="hidden" name="journey" value={journey.slug} />
    <input type="hidden" name="name" value={journey.title} />
    <input type="hidden" name="destination" value={journey.destination} />
    <input type="hidden" name="nights" value={journey.nights} />
    <input type="hidden" name="price" value={journey.price} />
  </>;
}

export function JourneyAvailability({ journey, title, copy, openMonths, closedNote, confirmationNote = "We confirm camp and flight space personally before anything is booked." }) {
  return (
    <section className={styles.availability} aria-labelledby={`${journey.slug}-availability`}>
      <div className={styles.availabilityIntro}>
        <span className={styles.sectionLabel}>Travel dates</span>
        <h2 id={`${journey.slug}-availability`}>{title}</h2>
        <p>{copy}</p>
        <p className={styles.seasonLine}><b>Journey window</b> {openMonths.join(" · ")}<br /><span>{closedNote}</span></p>
      </div>
      <form action="/request" method="get">
        <label>Preferred start date<input type="date" name="start-date" required /></label>
        <label>Traveling as<select name="party" defaultValue="2 people sharing"><option>Solo traveler</option><option>2 people sharing</option><option>3 to 4 people</option><option>5 to 8 people</option><option>9+ people</option></select></label>
        {hiddenJourneyFields(journey)}
        <button type="submit">Plan {journey.title} privately →</button>
        <small>{confirmationNote}</small>
      </form>
    </section>
  );
}

export function JourneyProofSection({ arc = "stillness" }) {
  return <div className={styles.proof}><JourneyProof arc={arc} /></div>;
}

export function JourneyFaqs({ journey }) {
  if (!journey.faqs?.length) return null;
  return (
    <section className={styles.faqs} aria-labelledby={`${journey.slug}-faqs`}>
      <header><span className={styles.sectionLabel}>Planning notes</span><h2 id={`${journey.slug}-faqs`}>The practical questions,<br />answered plainly.</h2></header>
      <div>{journey.faqs.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
    </section>
  );
}

export function StillnessAlternatives({ currentSlug }) {
  const collection = ["kimbilio", "kimya", "kupona", "runyararo", "utalala"];
  const currentIndex = Math.max(collection.indexOf(currentSlug), 0);
  const cards = [...collection.slice(currentIndex + 1), ...collection.slice(0, currentIndex)]
    .map(journeyFor)
    .filter(Boolean)
    .slice(0, 3);
  return (
    <section className={styles.related} aria-labelledby={`${currentSlug}-related`}>
      <header><span className={styles.sectionLabel}>Continue within Stillness</span><h2 id={`${currentSlug}-related`}>The same need.<br />A different landscape.</h2></header>
      <div>{cards.map((journey) => <Link className={styles.relatedCard} href={`/journeys/${journey.slug}`} key={journey.slug}>
        <img src={journey.image} alt={journey.imageAlt} loading="lazy" />
        <i aria-hidden="true" />
        <span>{journey.nights} nights · {journey.destination}</span>
        <h3>{journey.title}</h3>
        <p>{journey.tagline}</p>
        <b>Explore journey →</b>
      </Link>)}</div>
      <Link className={styles.relatedAll} href="/journeys/stillness">Explore the complete Stillness Collection →</Link>
    </section>
  );
}

export function ExhaustedAlternatives({ currentSlug }) {
  const collection = ["the-reset", "the-complete-restoration", "pure-decompression", "beach-then-wilderness"];
  const currentIndex = Math.max(collection.indexOf(currentSlug), 0);
  const cards = [...collection.slice(currentIndex + 1), ...collection.slice(0, currentIndex)]
    .map(journeyFor)
    .filter((journey) => journey?.image)
    .slice(0, 3);
  return (
    <section className={styles.related} aria-labelledby={`${currentSlug}-related`}>
      <header><span className={styles.sectionLabel}>Continue within Exhausted</span><h2 id={`${currentSlug}-related`}>The same need.<br />A different pace.</h2></header>
      <div>{cards.map((journey) => <Link className={styles.relatedCard} href={`/journeys/${journey.slug}`} key={journey.slug}>
        <img src={journey.image} alt={journey.imageAlt} loading="lazy" />
        <i aria-hidden="true" />
        <span>{journey.nights} nights · {journey.destination}</span>
        <h3>{journey.title}</h3>
        <p>{journey.tagline}</p>
        <b>Explore journey →</b>
      </Link>)}</div>
      <Link className={styles.relatedAll} href="/journeys/exhausted">Explore the complete Exhausted Collection →</Link>
    </section>
  );
}

export function HomecomingAlternatives({ currentSlug }) {
  const collection = ["calving-season", "calving-isolation", "full-calving-arc"];
  const cards = collection.filter((slug) => slug !== currentSlug).map(journeyFor).filter(Boolean);
  return <section className={styles.related} aria-labelledby={`${currentSlug}-related`}>
    <header><span className={styles.sectionLabel}>Continue within The Homecoming</span><h2 id={`${currentSlug}-related`}>The same arc.<br />A different pace.</h2></header>
    <div>{cards.map((journey) => <Link className={styles.relatedCard} href={`/journeys/${journey.slug}`} key={journey.slug}>
      <img src={journey.image} alt={journey.imageAlt} loading="lazy" /><i aria-hidden="true" />
      <span>{journey.nights} nights · {journey.destination}</span><h3>{journey.title}</h3><p>{journey.tagline}</p><b>Explore journey →</b>
    </Link>)}</div>
    <Link className={styles.relatedAll} href="/journeys/disconnected">Explore The Homecoming →</Link>
  </section>;
}

export function JourneyReturn() {
  return <section className="journey-return-section" aria-labelledby="journey-return-title"><div><span className={styles.sectionLabel}>The Return</span><h2 id="journey-return-title">The journey ends.<br /><em>The change does not.</em></h2></div><p>Then <Link href="/the-return">The Return</Link>: check-ins after you land, and the Silent Documentary.</p></section>;
}

export function JourneyPolicyLinks() {
  return <nav className="journey-policy-links" aria-label="Journey policies"><Link href="/policies">Policy overview</Link><Link href="/terms">Booking terms</Link><Link href="/cancellations">Cancellations &amp; refunds</Link><Link href="/travel-information">Before you travel</Link></nav>;
}

export function JourneyInclusions({ included, excluded }) {
  return <section className="journey-inclusions" aria-label="What is and is not included"><article><span>Included</span><p>{included}</p></article><article><span>Not included</span><p>{excluded}</p></article></section>;
}
