"use client";

import { useState } from "react";

const questions = [
  { key: "feeling", heading: "Right now, honestly, how are you?", choices: [
    ["exhausted", "Running on empty, and in need of real rest"],
    ["romantic", "In a relationship that needs a real moment together"],
    ["restless", "Restless, and itching to move or do something hard"],
    ["curious", "Curious, and wanting to be changed by what I see"],
    ["disconnected", "Disconnected from myself, or from the people I love"],
    ["celebratory", "Celebrating something that deserves more than a dinner"],
    ["purposeful", "At a turning point, wanting the trip to match where life is going"],
    ["isolated", "Alone more than I want to be, and ready for the right people"],
    ["overwhelmed", "Overwhelmed, with too much in my head and on my plate"],
    ["unsure", "I'm not sure yet"],
  ] },
  { key: "who", heading: "Who is traveling?", choices: [["solo", "Just me"], ["couple", "The two of us"], ["family", "My family"], ["team", "My team"]] },
  { key: "when", heading: "When are you thinking of going?", choices: [["0-3", "In the next 3 months"], ["3-6", "In 3 to 6 months"], ["6-12", "In 6 to 12 months"], ["unsure", "I'm not sure yet"]] },
];

const arcs = {
  exhausted: ["The Restoration", "Exhausted", true],
  disconnected: ["The Homecoming", "Disconnected", true],
  restless: ["The Unleashing", "Restless", false],
  curious: ["The Awakening", "Curious", false],
  romantic: ["The Reawakening", "Romantic", false],
  celebratory: ["The Milestone", "Celebratory", false],
  purposeful: ["The Alignment", "Purposeful", false],
  isolated: ["The Gathering", "Isolated", false],
  overwhelmed: ["The Simplicity", "Overwhelmed", false],
};

export default function FeelingArcQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const question = questions[step];
  const result = step >= questions.length;
  const arc = arcs[answers.feeling];
  function choose(key, value) {
    setAnswers((current) => ({ ...current, [key]: value }));
    if (key === "feeling" && value !== "unsure") {
      const url = new URL(window.location.href);
      url.searchParams.set("feeling", value);
      window.history.replaceState(null, "", url);
    }
  }
  function advance() { setStep(answers.feeling === "unsure" || step === questions.length - 1 ? questions.length : step + 1); }
  return <section id="feeling-quiz">
    <div className="wrap two">
      <div><div className="eyebrow">Begin with a feeling</div><h2>Find your <em>arc</em></h2><p style={{ marginTop: 24, color: "var(--muted)" }}>Answer a few questions. We will show you where your journey begins.</p></div>
      <div className="quizbox" aria-live="polite">
        {!result ? <>
          <div className="qstep"><div className="qlabel">Step {step + 1} of 3</div><h3>{question.heading}</h3>
            <div className="opts">{question.choices.map(([value, label]) => <button key={value} className={`opt${answers[question.key] === value ? " selected" : ""}`} type="button" aria-pressed={answers[question.key] === value} onClick={() => choose(question.key, value)}>{label}</button>)}</div>
            {step === 0 && <p className="qnote">This is guided self-discovery, not an assessment. A curator always makes the final call with you.</p>}
          </div>
          <div className="quiznav"><button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>← Back</button><button type="button" disabled={!answers[question.key]} onClick={advance}>Next →</button></div>
        </> : <div className="qresult">
          {!arc ? <><div className="eyebrow">Your result</div><h3>That is a good place to start.</h3><p>Tell us how you are, in your own words, and a curator will help you find your arc.</p><div className="cta-row"><a className="btn" href="/request">Begin the conversation →</a></div></> : <>
            <div className="eyebrow">{arc[1]} · {arc[0]}</div><h3>Your arc is {arc[0]}.</h3>
            {arc[2] ? <><p>Explore the published journeys for this arc, or tell us what you are going through.</p><div className="jslot"><a href={`/journeys?arc=${answers.feeling}`}>See the {arc[0].replace("The ", "")} journeys →</a></div></> : <p>Published journeys for this arc are coming. Every Ryravel journey is designed privately, and yours can be too.</p>}
            <div className="cta-row"><a className="btn" href={`/request?arc=${answers.feeling}`}>Tell us what you're going through →</a>{!arc[2] && <a className="btn ghost" href={`mailto:welcome@ryravel.com?subject=${encodeURIComponent(`Notify me: ${arc[1]}`)}`}>Notify me when journeys launch →</a>}</div>
          </>}
          <button type="button" className="opt" onClick={() => { setStep(0); setAnswers({}); }}>Start again</button>
        </div>}
      </div>
    </div>
  </section>;
}
