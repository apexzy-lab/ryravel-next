"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import HeroVideo from "./HeroVideo";
import { journeys as journeyCatalogue } from "../data";
import { caseStudies } from "../case-studies/caseStudies";
import { feelingArcs, openFeeling } from "../feelingArcs";

const questions = [
  { q: "Right now, honestly, how are you?", opts: [...feelingArcs.map((arc) => [arc.choice, arc.slug]), [openFeeling.choice, "open"]] },
  { q: "Who is traveling?", opts: [["Just me", "solo"], ["The two of us", "couple"], ["My family", "family"], ["My team", "team"]] },
  { q: "When are you thinking of going?", opts: [["In the next 3 months", "0-3"], ["In 3 to 6 months", "3-6"], ["In 6 to 12 months", "6-12"], ["I'm not sure yet", "unsure"]] },
];

const homepageJourneys = journeyCatalogue.filter((journey) => journey.arc !== "stillness");
const journeyNames = { "the-complete-restoration": "The Complete Restoration", "pure-decompression": "Pure Decompression", "beach-then-wilderness": "Beach, Then Wilderness" };
const homepageStories = caseStudies.slice(0, 3);

function SelectedJourneys() {
  const track = useRef(null);
  const animation = useRef(null);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(track.current);
    return () => { preference.removeEventListener("change", update); observer.disconnect(); cancelAnimationFrame(animation.current); };
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused || !visible || reducedMotion) return;
    const timer = setInterval(() => { if (!document.hidden) move(1); }, 6000);
    return () => clearInterval(timer);
  }, [playing, hovered, focused, visible, reducedMotion]);

  function updatePosition() {
    const element = track.current;
    const card = element.firstElementChild;
    const stride = card.getBoundingClientRect().width + parseFloat(getComputedStyle(element).columnGap);
    setPosition(Math.round(element.scrollLeft / stride) % homepageJourneys.length);
    if (animation.current === null && element.scrollLeft >= homepageJourneys.length * stride - 2) element.scrollLeft = 0;
  }

  function stopAnimation() {
    cancelAnimationFrame(animation.current);
    animation.current = null;
    track.current.style.scrollSnapType = "";
  }

  function move(direction) {
    const element = track.current;
    stopAnimation();
    const card = element.firstElementChild;
    const stride = card.getBoundingClientRect().width + parseFloat(getComputedStyle(element).columnGap);
    let current = Math.round(element.scrollLeft / stride);
    element.style.scrollSnapType = "none";
    if (current >= homepageJourneys.length) { element.scrollLeft = 0; current = 0; }
    if (current === 0 && direction < 0) { element.scrollLeft = homepageJourneys.length * stride; current = homepageJourneys.length; }
    const start = element.scrollLeft;
    const destination = (current + direction) * stride;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1000;
    const started = performance.now();
    function glide(now) {
      const progress = duration ? Math.min((now - started) / duration, 1) : 1;
      const easing = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      element.scrollLeft = start + (destination - start) * easing;
      if (progress < 1) animation.current = requestAnimationFrame(glide);
      else {
        if (current + direction >= homepageJourneys.length) element.scrollLeft = 0;
        animation.current = null;
        element.style.scrollSnapType = "";
        updatePosition();
      }
    }
    animation.current = requestAnimationFrame(glide);
  }

  return <section className="journeys cinematic-journeys" aria-labelledby="selected-journeys-heading" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="journeys-header"><div><span className="kicker">Selected journeys</span><h2 className="serif-h2" id="selected-journeys-heading">Crafted for the way <em>you want to arrive</em></h2></div><Link className="all-link" href="/journeys">All journeys →</Link></div>
    <div className="cinematic-stage">
      <div className="journey-slider cinematic-track" id="selected-journeys-track" ref={track} onScroll={updatePosition} onPointerDown={stopAnimation} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Selected journeys slideshow">{[...homepageJourneys, homepageJourneys[0]].map((journey, index) => {
        const clone = index >= homepageJourneys.length;
        const name = journeyNames[journey.slug] || journey.title;
        const active = !clone && index === position;
        return <article className="cinematic-slide" key={index} aria-hidden={clone || !active} inert={clone || !active ? true : undefined} aria-roledescription="slide" aria-label={clone ? undefined : `${index + 1} of ${homepageJourneys.length}: ${name}`}>
          <img className="cinematic-photo" src={journey.image} alt={clone ? "" : journey.imageAlt || name} loading={index < 2 ? "eager" : "lazy"} />
          <div className="cinematic-shade" />
          <div className="cinematic-copy">
            <p className="cinematic-arc">{journey.arc === "exhausted" ? "Exhausted · The Restoration" : "Disconnected · The Homecoming"}</p>
            <h3>{name}</h3>
            <p className="cinematic-description">{journey.description}</p>
            <p className="cinematic-meta"><span>{journey.nights} nights · {journey.destination}</span><span>From {journey.price} / person</span></p>
            <Link className="cinematic-explore" href={`/journeys/${journey.slug}`} tabIndex={active ? 0 : -1}>Explore journey <span aria-hidden="true">→</span></Link>
          </div>
        </article>;
      })}</div>
      <div className="cinematic-controls">
        <p className="cinematic-count" aria-live={playing && !focused ? "off" : "polite"}>{String(position + 1).padStart(2, "0")} <span>/ {String(homepageJourneys.length).padStart(2, "0")}</span></p>
        <div className="cinematic-progress" aria-label="Choose a journey">{homepageJourneys.map((journey, index) => <button key={journey.slug} type="button" className={index === position ? "active" : ""} aria-label={`Show ${journeyNames[journey.slug] || journey.title}`} aria-current={index === position ? "true" : undefined} onClick={() => { stopAnimation(); track.current.scrollTo({ left: index * track.current.clientWidth, behavior: reducedMotion ? "instant" : "smooth" }); }}><span /></button>)}</div>
        <div className="cinematic-actions">{!reducedMotion && <button className="cinematic-pause" type="button" aria-label={playing ? "Pause automatic sliding" : "Play automatic sliding"} onClick={() => setPlaying(!playing)}>{playing ? "Ⅱ Pause" : "▷ Play"}</button>}<button type="button" aria-label="Previous journey" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next journey" onClick={() => move(1)}>→</button></div>
        <p className="cinematic-next"><span>Next journey</span>{journeyNames[homepageJourneys[(position + 1) % homepageJourneys.length].slug] || homepageJourneys[(position + 1) % homepageJourneys.length].title}</p>
      </div>
    </div>
    <p className="cinematic-care">Private journeys · Personally curated · 24/7 support while you travel</p>
  </section>;
}

export function FeelingQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [complete, setComplete] = useState(false);
  const winner = complete ? feelingArcs.find((arc) => arc.slug === answers[0]) : null;
  const matchingJourneys = winner?.launched ? journeyCatalogue.filter((journey) => journey.arc === winner.slug).slice(0, 4) : [];

  function clearFeelingFromUrl() {
    const url = new URL(window.location.href);
    url.searchParams.delete("feeling");
    window.history.replaceState(null, "", url);
  }

  function next() {
    if (!selected) return;
    setAnswers([...answers, selected]);
    if (step === questions.length - 1 || (step === 0 && selected === "open")) setComplete(true);
    else { setStep(step + 1); setSelected(null); }
  }

  function back() {
    if (!step) return;
    setStep(step - 1); setAnswers(answers.slice(0, -1)); setSelected(answers[answers.length - 1]);
  }

  function restart() { setStep(0); setAnswers([]); setSelected(null); setComplete(false); clearFeelingFromUrl(); }

  return <section className="quiz-section" id="feeling-quiz">
    <div className="quiz-intro"><span className="kicker">Begin with a feeling</span><h2 className="serif-h2">Find your <em>arc</em></h2><p>Answer a few questions. We will show you where your journey begins.</p></div>
    <div className="quiz-panel"><div className="quiz-bar"><div className="quiz-bar-fill" style={{ width: complete ? "100%" : `${((step + 1) / questions.length) * 100}%` }} /></div>
      {!complete ? <div className="quiz-inner"><p className="quiz-step">Step {step + 1} of {questions.length}</p><h3 className="quiz-q">{questions[step].q}</h3><div className="quiz-opts">{questions[step].opts.map(([text, answer]) => <button type="button" aria-pressed={selected === answer} className={`quiz-opt${selected === answer ? " sel" : ""}`} key={text} onClick={() => { setSelected(answer); if (step === 0) { if (answer === "open") clearFeelingFromUrl(); else { const url = new URL(window.location.href); url.searchParams.set("feeling", answer); window.history.replaceState(null, "", url); } } }}>{text}</button>)}</div>{step === 0 && <p>This is guided self-discovery, not an assessment. A curator always makes the final call with you.</p>}<div className="quiz-nav"><button type="button" className="quiz-back" onClick={back} disabled={step === 0}>← Back</button><button type="button" className="quiz-fwd" onClick={next} disabled={!selected}>{step === questions.length - 1 ? "See my arc →" : "Next →"}</button></div></div> :
        <div className="quiz-result show" aria-live="polite">{winner ? <><p className="quiz-res-arc">{winner.feeling} · {winner.name}</p><h3 className="quiz-res-name">{winner.launched ? "Your journey begins with" : "Your arc is"} {winner.name}.</h3><p className="quiz-res-desc">{winner.launched ? "Explore the published journeys for this arc, or tell us what you are going through." : "Published journeys for this arc are coming. Tell us what you're going through, and we will design yours."}</p>{matchingJourneys.length > 0 && <div className="quiz-matches" aria-label="Journeys matching your arc">{matchingJourneys.map((journey) => <Link key={journey.slug} href={`/journeys/${journey.slug}`}><img src={journey.image} alt={journey.imageAlt || journey.title} loading="lazy" /><span><strong>{journey.title}</strong><small>{journey.nights} nights · {journey.destination}</small></span><span aria-hidden="true">→</span></Link>)}</div>}<div className="quiz-res-btns"><Link className="btn-primary" href={`/request?arc=${winner.slug}`}>Tell us what you're going through →</Link>{!winner.launched && <a href={`mailto:welcome@ryravel.com?subject=${encodeURIComponent(`Notify me: ${winner.feeling}`)}`}>Notify me when journeys launch →</a>}</div></> : <><h3 className="quiz-res-name">That is a good place to start.</h3><p className="quiz-res-desc">Tell us how you are, in your own words, and a curator will help you find your arc.</p><Link className="btn-primary" href="/request">Begin the conversation →</Link></>}<button type="button" className="quiz-restart" onClick={restart}>Start again</button></div>}
    </div>
  </section>;
}

export default function HomepageExperience() {
  return <main className="new-home">
    <section className="hero"><HeroVideo /><div className="hero-overlay" /><div className="hero-body"><span className="hero-eye">Worldwide bespoke travel, designed for who you become</span><h1 className="hero-h1">The journey ends.<br /><em>The change does not.</em></h1><p className="hero-sub">Every journey begins not with a country, but with a feeling. We choose from the world to design the place, pace and experiences that serve it.</p><div className="hero-btns"><a className="btn-primary" href="#feeling-quiz">Begin with a feeling</a><Link className="btn-quiet" href="/journeys">Explore journeys</Link></div></div><span className="scroll-cue">Scroll ↓</span></section>

    <div className="ticker" aria-hidden="true"><div className="ticker-inner">{["Worldwide bespoke journeys", "24/7 curator support", "No two journeys alike", "Emotion-led by design", "Human-curated worldwide", "Worldwide bespoke journeys", "24/7 curator support", "No two journeys alike", "Emotion-led by design", "Human-curated worldwide"].map((item, index) => <span className="ticker-item" key={`${item}-${index}`}>{item}</span>)}</div></div>

    <section className="manifesto"><div className="manifesto-left"><span className="kicker">The Ryravel manifesto</span><h2>Travel is not a reward<br />for <em>surviving</em><br />your life.</h2></div><div className="manifesto-right"><p>It is not a status symbol. Travel is the most direct path from <em>who you are right now</em> to <em>who you are capable of becoming.</em></p><p>But only if it begins with the right question. Not where do you want to go, but <em>how do you want to feel?</em></p><span className="manifesto-sig">Ryravel, founded on a feeling. Built for The Return.</span></div></section>

    <section className="return-section"><div className="return-header"><div><span className="kicker">Case studies</span><h2 className="serif-h2">What came home <em>with them.</em></h2></div><Link className="return-link" href="/case-studies">Explore the case studies →</Link></div><div className="return-grid">{homepageStories.map((study) => <article className="return-card" key={study.slug}><p className="return-arc">{study.arc}</p><div className="return-row"><p className="return-label">Their journey</p><p className="return-text">{study.intro}</p></div><div className="return-row"><p className="return-label">In their words</p><blockquote className="return-text"><em>“{study.quote}”</em></blockquote></div><p className="return-name">{study.traveller}</p><p className="return-journey">{study.destination} · {study.dates}</p><Link className="return-story-link" href={`/case-studies/${study.slug}`}>Read the full story →</Link></article>)}</div><p className="return-privacy">Every journey is designed directly by Maryangel Ajuzieogu, founder of Ryravel. <Link href="/about#curators">Meet the founder →</Link></p><p className="return-privacy">Real journeys, documented from before the trip to after the return. Some names are changed for privacy. Real names are shared with permission. Outcomes are personal.</p></section>

    <section className="principles"><span className="kicker">The Ryravel method</span><h2 className="serif-h2">Travel designed backwards from <em>The Return.</em></h2><div className="principles-grid">{[["01", "Begin with a feeling", "We start with how you are right now. Dates and destinations come after."], ["02", "Design the arc", "Arrival, the middle and the return each get their own pace."], ["03", "Place only what matters", "Every experience has a reason to be there. Geography is not the brief. You are."], ["04", "Plan the return.", "Every journey closes with a deliberate bridge back to daily life."]].map(([number, title, copy]) => <article className="principle" key={number}><p className="principle-num">{number}</p><h3>{title}</h3><p>{copy}</p></article>)}</div><Link className="all-link" href="/about#method">How we design →</Link></section>

    <section className="home-travel-styles"><div><span className="kicker">Worldwide journey design</span><h2 className="serif-h2">The world is available.<br /><em>The brief is personal.</em></h2><p>For families, couples, solo travelers and leadership teams, we consider bespoke requests beyond the collection.</p><Link className="all-link" href="/travel-styles">Explore every travel style →</Link></div><nav aria-label="Travel styles">{[["Luxury travel planning", "/luxury-travel-planning", "Private journeys that start with what you're going through, not where you want to go."], ["Family and multigenerational travel", "/luxury-family-travel", "Family journeys that ask less of the family organizer."], ["Honeymoons and journeys for two", "/luxury-honeymoons", "A honeymoon designed for the two people taking it."], ["Restorative travel", "/luxury-wellness-retreats", "Rest before programming, designed around what recovery means to you."], ["Team Restoration retreats", "/luxury-corporate-retreats", "Retreats for teams that need more than a change of scenery."], ["Emotion-led journeys", "/transformational-travel", "Journeys designed around how you want to feel when you come back, not where you want to go."]].map(([label, href, description], index) => <Link href={href} key={href}><span>0{index + 1}</span><span className="home-travel-style-copy"><strong>{label}</strong><small>{description}</small></span><i>Explore →</i></Link>)}</nav></section>

    <SelectedJourneys />

    <section className="stillness" aria-labelledby="stillness-heading">
      <div className="stillness-visual" aria-hidden="true"><img src="/images/stillness-collection-forest.jpg" alt="" width="1080" height="1350" loading="lazy" /></div>
      <div className="stillness-shade" aria-hidden="true" />
      <div className="stillness-content">
        <h2 className="stillness-word" id="stillness-heading">Stillness</h2>
        <Link className="stillness-all" href="/journeys/stillness">Explore the Stillness Collection →</Link>
      </div>
    </section>

    <FeelingQuiz />

    <section className="global-cta"><span className="kicker">Begin your return</span><h2>How do you want<br />to <em>feel?</em></h2><p>One honest conversation is all it takes. Tell us where you are, and we will design the rest.</p><div className="cta-btns"><Link className="btn-cta" href="/request">Begin your return</Link><Link className="btn-cta-ol" href="/journeys">Explore journeys</Link></div></section>

  </main>;
}
