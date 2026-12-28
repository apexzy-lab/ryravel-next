import Link from "next/link";
import Image from "next/image";
import { buildMetadata } from "../../seo";
import { buildPassageSchema } from "../schema";
import frame from "../passage.module.css";
import styles from "../transformational-travel-vs-wellness-retreat/article.module.css";
import local from "../how-long-does-burnout-recovery-take/burnout.module.css";

const title = "Should You Hold a Company Retreat After Layoffs?";
const path = "/passage/should-you-hold-a-company-retreat-after-layoffs";
const hero = "/images/passage-company-retreat-after-layoffs.jpg";
const description = "The room is quieter now. An essay on what the people who remain need from leadership, and when a company gathering can help after layoffs.";

export const metadata = {
  ...buildMetadata({ title: `${title} | Passage by Ryravel`, description, path, image: hero, absoluteTitle: true }),
  openGraph: { title, description, url: `https://ryravel.com${path}`, type: "article", images: [{ url: `https://ryravel.com${hero}`, width: 1280, height: 1600, alt: "Elephants crossing a grassy landscape beneath a wide blue sky" }] },
};

const sources = [
  ["Brockner and colleagues, perceived control and layoff survivors", "https://journals.sagepub.com/doi/10.2307/4131456"],
  ["Culture Amp, what layoffs do to employee engagement", "https://www.cultureamp.com/blog/company-layoffs-myths"],
  ["Trevor and Nyberg, downsizing and voluntary turnover", "https://journals.aom.org/doi/abs/10.5465/amj.2008.31767250"],
  ["Kahoot, 2025 survey of layoff survivors", "https://kahoot.com/press/2025/06/17/65-of-layoff-survivors-say-lack-of-training-led-to-costly-mistakes/"],
  ["Gallup, State of the Global Workplace", "https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx"],
];

export default function RetreatAfterLayoffsEssay() {
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: title, description, genre: "Essay", articleSection: "The Restoration", image: `https://ryravel.com${hero}`, datePublished: "2026-12-28", dateModified: "2026-12-28", author: { "@type": "Person", name: "Maryangel Ajuzieogu", url: "https://ryravel.com/about" }, publisher: { "@type": "Organization", name: "Ryravel", url: "https://ryravel.com" }, mainEntityOfPage: `https://ryravel.com${path}` };
  return <div className={frame.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPassageSchema(schema)).replace(/</g, "\\u003c") }} />
    <div className={frame.header}><Link className={frame.logo} href="/passage" aria-label="Passage, a Ryravel publication home">Passage <span>A Ryravel Publication</span></Link><nav className={frame.nav} aria-label="Passage sections"><Link href="/passage">Latest</Link><Link href="/passage#issue-01">The Restoration</Link><Link href="/passage#about-passage">About</Link></nav></div>
    <main>
      <header className={styles.articleHeader}><span className={frame.eyebrow}>The Restoration · Essay 12</span><h1>Should You Hold a Company Retreat <em>After Layoffs?</em></h1><p className={styles.dek}>The room is quieter now. What you do with the quiet decides who stays.</p><p className={styles.meta}>By <Link href="/about">Maryangel Ajuzieogu</Link><span>·</span><time dateTime="2026-12-28">December 28, 2026</time><span>·</span>7 min read</p></header>
      <figure className={styles.heroFigure}><Image src={hero} alt="Elephants crossing a grassy landscape beneath a wide blue sky" width={1280} height={1600} priority sizes="(max-width: 768px) 100vw, 1100px" /><figcaption>A gathering cannot erase an absence. It can make room for an honest conversation about what comes next.</figcaption></figure>
      <article className={styles.body}>
        <p className={styles.lead}>There is a chair no one sits in now. Perhaps the person who used it was a colleague everyone trusted, or the one who knew how to make the difficult week easier. The calendar moves on. The work does not disappear. And somewhere in a leadership meeting, someone asks whether it might be time to bring the team together.</p>
        <p>It may be. But if the purpose is to lift morale with a pleasant day away, the question has come too early. The people who remain are not an audience waiting to be entertained. They are people trying to understand what happened, whether it will happen again, and what the company expects them to carry.</p>
        <h2>The people who <em>remain</em></h2>
        <p>Layoffs change the work of the people who stay. They also change the meaning of ordinary reassurances. A <a href="https://www.cultureamp.com/blog/company-layoffs-myths" target="_blank" rel="noopener noreferrer">Culture Amp analysis</a> found that survivor engagement had not returned to its pre-layoff level two years later in the companies it studied. In a <a href="https://kahoot.com/press/2025/06/17/65-of-layoff-survivors-say-lack-of-training-led-to-costly-mistakes/" target="_blank" rel="noopener noreferrer">2025 survey of 1,064 US workers</a>, 61% of layoff survivors reported an immediate increase in workload, while only 27% reported structured training for their changed responsibilities. That is a vendor survey, not a universal estimate, but the gap it describes is recognizable.</p>
        <p>Research by <a href="https://journals.aom.org/doi/abs/10.5465/amj.2008.31767250" target="_blank" rel="noopener noreferrer">Trevor and Nyberg</a> found that downsizing was associated with increased voluntary turnover, and that fair human-resource practices softened that relationship. Earlier work by <a href="https://journals.sagepub.com/doi/10.2307/4131456" target="_blank" rel="noopener noreferrer">Brockner and colleagues</a> found that perceived control mattered to survivors&apos; commitment. Neither finding is a trial of a retreat. Together, they point toward a more basic need: truthful communication, fair treatment and some agency over the work ahead.</p>
        <h2>What a gathering <em>cannot do</em></h2>
        <p>A beautiful venue can change the view through the window. It cannot answer whether another round of cuts is coming. A shared meal cannot redistribute the work of departed colleagues. Asking people to celebrate before leaders can explain the plan risks turning the day into another demand on them.</p>
        <p>There are moments when a company should not hold an event at all. If further layoffs are likely, say what you can honestly say and do not sell certainty you do not have. If finances are strained, spending on an elaborate gathering may be hard to justify to those who have just watched colleagues leave. If roles and reporting lines are still unsettled, begin with smaller conversations and a workable staffing plan.</p>
        <h2>When the room is <em>ready</em></h2>
        <p>Once the immediate departures and practical responsibilities are settled, a gathering may have a different purpose. It can be a reset: an opportunity for leaders to acknowledge the loss, explain the decisions they are able to explain, hear what has changed in the work and commit to actions people can check later. For some teams, that might happen several weeks after the last departure. The four-to-ten-week window proposed in the original essay is an editorial judgment, not a research-backed deadline. Readiness matters more than a date on the calendar.</p>
        <p>The most useful part of the day may be the least theatrical. A senior leader says plainly what happened without asking for gratitude. People are allowed to name the tasks they have inherited. Someone records which work will stop, which work must continue, who owns each decision and when those decisions will be revisited. The company leaves with dated commitments rather than a photograph of togetherness.</p>
        <p>Participation should be possible for people who cannot travel, and any social time should be genuinely optional. The point is not to require a performance of optimism. It is to make it safer to say what is true.</p>
        <h2>After the <em>day</em></h2>
        <p>The event is only credible if the next month looks different. Managers need the time and authority to act on what they heard. <a href="https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx" target="_blank" rel="noopener noreferrer">Gallup&apos;s workplace reporting</a> shows that manager engagement has fallen sharply in recent years. If the people asked to steady a team are themselves overwhelmed, an inspiring afternoon will not solve it.</p>
        <p>So return to the workload. Tell the team which requests have been declined, which deadlines have moved, where training is available and what remains unresolved. Keep the promises small enough to keep. Then report back, including when the answer is not yet the one people hoped for.</p>
        <h2>Where Ryravel <em>fits</em></h2>
        <p>Not every reset needs a travel company. A candid, local, one-day conversation may be exactly right, and Ryravel would rather say that than design a journey the organization does not need. When a team has reached stability and there is a real reason to step away together, we can help design a private retreat around a clear brief. That is a bespoke proposal, not a fixed-price cure for the effects of layoffs.</p>
        <p>We cannot promise that a retreat will prevent resignations or repair trust. The research above does not establish that outcome. What we can help create is a setting that supports the conversation leadership has already committed to having.</p>
        <h2>Back to the empty <em>chair</em></h2>
        <p>It is still there when everyone returns. What changes is whether the people sitting beside it have heard the truth, have a say in the work now asked of them, and can see their leaders doing what they said they would do. That is where any worthwhile gathering begins.</p>
        <div className={styles.ctaBox}><h3>Begin with the <em>brief.</em></h3><p>If your organization is ready to have that conversation, tell us what your team needs, and what has already changed.</p><Link href="/request">Discuss a team retreat <span aria-hidden="true">→</span></Link><Link href="/luxury-corporate-retreats">Explore leadership retreats <span aria-hidden="true">→</span></Link></div>
        <div className={styles.sources}><h2>Sources &amp; further reading</h2><ul>{sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul></div>
      </article>
      <aside className={styles.authorBox} aria-label="About the author"><Image src="/people/maryangel-ajuzieogu.webp" alt="Maryangel Ajuzieogu" width={106} height={106} /><div><h2>Maryangel Ajuzieogu</h2><p className={styles.authorRole}>Founder, Ryravel</p><p>Maryangel designs journeys around each traveller&apos;s brief and writes about the emotional territory of travel.</p></div></aside>
      <section className={styles.related} aria-labelledby="related-title"><span className={frame.eyebrow}>More from Passage</span><h2 id="related-title">Keep reading</h2><div className={local.relatedLinks}><Link href="/passage/when-a-senior-leader-burns-out"><span>The Restoration · Essay 06</span><strong>What Should a Company Do When a Senior Leader Burns Out?</strong><small>Read the essay →</small></Link><Link href="/passage/how-long-does-burnout-recovery-take"><span>The Restoration · Essay 04</span><strong>How Long Does Burnout Recovery Actually Take?</strong><small>Read the essay →</small></Link></div><Link className={styles.backLink} href="/passage">Explore Passage <span aria-hidden="true">→</span></Link></section>
    </main>
  </div>;
}
