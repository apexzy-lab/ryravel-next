import Link from "next/link";
import JourneyProof from "../../components/JourneyProof";
import JourneyTrustLayer, { JourneyPricingNote } from "../../components/JourneyTrustLayer";
import JourneyPhaseOverview from "./JourneyPhaseOverview";
import { ExhaustedAlternatives, JourneyPolicyLinks, JourneyReturn, JourneyInclusions } from "./JourneyPlanning";

const months = [
  ["January", "shoulder"], ["February", "shoulder"], ["March", "low"], ["April", "low"],
  ["May", "low"], ["June", "shoulder"], ["July", "high"], ["August", "high"],
  ["September", "high"], ["October", "high"], ["November", "shoulder"], ["December", "shoulder"],
];

export default function ExhaustedRestorationSix() {
  return (
    <main className="restoration-page">
      <section className="restoration-hero">
        <img src="/journeys/ex9/exhausted-zanzibar-coast.webp" alt="The quiet Zanzibar coastline beneath a clear blue sky" />
        <div className="restoration-hero-overlay" />
        <div className="restoration-hero-content">
          <p className="restoration-eyebrow">Exhausted · The Restoration</p>
          <p className="restoration-collection">Pure Decompression</p>
          <h1>Pure Decompression</h1>
          <p className="restoration-hero-em">Six nights. One island. Nothing asked of me except to stop.</p>
          <div className="restoration-meta">
            <p>Duration <span>6 Nights</span></p>
            <p>Destination <span>Zanzibar</span></p>
            <p>From <span>$14,033 / person</span></p>
            <p>Arc <span>Exhausted · The Restoration</span></p>
          </div>
        </div>
      </section>

      <section className="restoration-intro"><div>
        <p className="restoration-intro-lead">I&apos;m not a person who does nothing well. I bring a laptop everywhere out of habit, not need, and I&apos;d already opened it twice before the seatbelt sign turned off. By day three I couldn&apos;t remember where I&apos;d put it.</p>
        <p>Six nights, one island, no packing halfway through. I went in expecting to get bored by day four and prove to myself that stillness wasn&apos;t really for me. Instead the boredom never showed up, just a slow, almost embarrassing willingness to sit still and let a place do the work I usually do myself.</p>
      </div></section>

      <JourneyPhaseOverview phases={["Arrive & Exhale","Stillness Deepens","Close & Carry"]} />
      <details className="restoration-content journey-day-details"><summary>Read the journey day by day</summary>
        <section className="restoration-phase">
          <header><p>Phase One</p><h2>Arrive &amp; Exhale</h2><span>Nights 1 to 2 · Zanzibar</span><strong>Baraza Resort &amp; Spa <em>· spa-first, Bwejuu Beach</em></strong></header>
          <article className="restoration-day"><p className="day-number">Day One</p><h3>You Are Here Now</h3><small>Staying: Baraza Resort &amp; Spa, Bwejuu Beach</small><p>My driver asked exactly one question, whether the flight was long, and let it drop when I gave him a one-word answer. Fine by me. The villa had a coconut on the table with a straw already in it, which felt like someone had read my mind before I&apos;d formed the thought. I found a card in handwriting I didn&apos;t recognize, propped against a lamp, and I read it twice before I let myself actually sit down. Dinner was small, quiet, over faster than I expected. I was asleep before ten, which hasn&apos;t happened on a Tuesday in years.</p></article>
          <article className="restoration-day"><p className="day-number">Day Two</p><h3>The Body First</h3><p>Nobody woke me up, so I woke up at nine anyway out of pure habit and lay there annoyed at myself for it, then decided that was allowed too. Breakfast arrived without a menu, just what the kitchen felt like making, and it was better for it. Ninety minutes on a table with clove and coconut oil undid a knot behind my left shoulder blade I&apos;d stopped mentioning to anyone because it never went away. It went away. I spent the afternoon switching between the pool and the beach so often I lost count, and dinner happened whenever I decided my stomach had a vote, which, that night, it did around eight.</p></article>
        </section>

        <figure className="restoration-image"><img src="/journeys/ex9/exhausted-stone-town-spice.webp" alt="A close view of ground spices in Stone Town" /><figcaption>Stone Town · Zanzibar</figcaption></figure>

        <section className="restoration-phase">
          <header><p>Phase Two</p><h2>Stillness Deepens</h2><span>Nights 3 to 5 · Zanzibar</span><strong>Tulia Zanzibar, Zuri Zanzibar, or The Residence Zanzibar <em>· boutique coastal properties</em></strong></header>
          <article className="restoration-day"><p className="day-number">Day Three</p><h3>The Island Speaks Softly</h3><small>Staying: Tulia Zanzibar / Zuri Zanzibar / The Residence Zanzibar</small><p>My guide walked fast until he noticed I wasn&apos;t, and then he just didn&apos;t anymore. We spent longer at the spice market than any tour would allow, mostly because he kept handing me things to smell and waiting to see if I could guess them. I got cardamom right and cloves wrong twice in a row, which he found genuinely funny. Lunch was on a rooftop, cooked by a woman who runs the same three dishes every day because, she told me flatly, they&apos;re the right three dishes. I believed her by the second bite. That evening a dhow took us out past the harbour, and somewhere in the second hour I realized I hadn&apos;t thought about my inbox once, which was new.</p></article>
          <article className="restoration-day"><p className="day-number">Day Four</p><h3>Sand, Sea, Nothing Else</h3><p>I had a full day with nothing written into it and no idea what to do with that at first. I tried the water, got bored of it faster than expected, tried a book, gave up on that too. Eventually I just sat and watched a fisherman untangle the same net for what looked like an hour, and it was, somehow, the most restful thing I did all day. My concierge never once called, which I&apos;d half expected to find unsettling. It didn&apos;t.</p></article>
          <aside className="restoration-signature"><p>Ryravel Signature · The Beach Gift · Day 4</p><h3>&quot;You came here exhausted. Today, you don&apos;t have to be anything at all.&quot;</h3><span>I almost missed it. It was tucked under a sunshade a few metres from my chair, and I&apos;d assumed it belonged to whoever had been there before me until I saw my own name on the note. Inside was a kaftan that actually fit, and I laughed a little at how specific that felt, someone had clearly asked the right question at the right time weeks ago. The note said I didn&apos;t have to be anything today, and I read it standing up, sand still on my feet, and had to sit back down for a second. Dinner was in the same spot that night, a table that hadn&apos;t been there that morning, just me, the tide, and food I ate without checking my phone once beside the plate.</span></aside>
          <article className="restoration-day"><p className="day-number">Day Five</p><h3>Something You Didn&apos;t Expect</h3><p>A car showed up after breakfast with no real explanation, and by then I&apos;d stopped needing one. We ended up on a family&apos;s spice plot, not a stop on a route, an actual working farm, and their daughter handed me a raw clove bud to smell before I&apos;d said a word. She corrected my grip on the grinding stone twice, patiently, the way you correct someone you&apos;ve decided is worth the effort. We cooked with what we&apos;d cut that morning, and I burned the first batch of rice, which she found hilarious and didn&apos;t let me forget for the rest of the visit. The afternoon brought a second spa session, exactly the kind I&apos;d mentioned wanting two days earlier, without anyone asking me to repeat myself.</p></article>
          <aside className="restoration-signature"><p>Ryravel Signature · The Photoshoot · Day 5</p><h3>Not a tourist photo. Something closer to proof.</h3><span>A woman with a camera caught me mid-laugh at something the beach vendor had said, and instead of asking me to reset, she just kept shooting. Turns out that was the plan. No posed lineup, no chin-up-shoulders-back, just someone quietly recording an afternoon that was already happening. I forgot she was there twice. The pictures showed up four days after I&apos;d landed back home, in the middle of a Tuesday meeting I was only half paying attention to, and I had to close my laptop for a minute. That evening I sat down at a table with my name written on the reservation slip in ink, and the waiter told me, unprompted, exactly which two dishes not to skip.</span></aside>
        </section>

        <blockquote>&quot;Rest comes first. Wonder waits until the body has actually stopped bracing for the next thing.&quot;</blockquote>

        <section className="restoration-phase">
          <header><p>Phase Three</p><h2>Close &amp; Carry</h2><span>Nights 6 to 7 · Zanzibar</span><strong>Tulia Zanzibar, Zuri Zanzibar, or The Residence Zanzibar <em>· same property, final nights</em></strong></header>
          <article className="restoration-day"><p className="day-number">Day Six</p><h3>The Lightest Day</h3><small>Staying: Tulia Zanzibar / Zuri Zanzibar / The Residence Zanzibar</small><p>Nothing was booked and I kept it that way out of stubbornness more than intention. I ended up watching a man carve a piece of driftwood into something that was slowly, unmistakably, becoming a bird, and I bought it before he&apos;d even finished the beak. I skipped the kayak. I skipped the last spa slot too, twice offered, twice declined, because sitting under a tree doing genuinely nothing had become, against all my instincts, the thing I actually wanted. Dinner that night had a small toast attached to it. My host said a few words, raised a glass, and then, smartly, disappeared. A journal was waiting at my seat, blank, and I put off writing in it because whatever I&apos;d write that night would just be about being tired, and I wasn&apos;t anymore.</p></article>
          <article className="restoration-day"><p className="day-number">Day Seven</p><h3>Late Checkout. The Return Begins.</h3><p>Breakfast came out without me asking what time it was, and I realized I hadn&apos;t asked once all week. Checkout wasn&apos;t until one, so I let the coffee go cold twice and made a third pot&apos;s worth of small talk with a waiter I&apos;d apparently seen every morning without properly noticing him until now. A box was handed to me at the door, heavier than I expected, and I carried it on my lap the whole ride rather than let it go in the trunk. Cold water. A single flower stem, not a bouquet, just one, which felt oddly right. A letter I put straight into my bag, unread, on purpose.</p></article>
          <aside className="restoration-signature"><p>Ryravel Signature · The Departure Box · Day 7</p><h3>What I actually carried home.</h3><span>I read the letter at the gate, not in the air, because I got impatient waiting for boarding and needed something to do with my hands. What it said is mine to keep. What I&apos;ll say is that I read it twice, which I never do with anything, and by the second read I wasn&apos;t thinking about the six days behind me at all, just about how quiet my head had gotten without my noticing it happen. I came in expecting to get bored and prove a point to myself. Instead I landed back home and caught myself, three separate times in the first week, waiting a beat before answering something, the way I had on that beach. Small. But it stuck.</span></aside>
        </section>
      </details>

      <section className="restoration-hotels"><div><p className="section-label">Where You Stay</p><h2>One island. A choice of two settings.</h2><div className="restoration-hotel-grid">
        <article><span>Zanzibar · Coast</span><h3>Baraza Resort &amp; Spa</h3><em>Spa-first · Bwejuu Beach</em><strong>Nights 1 to 2</strong></article>
        <article><span>Zanzibar · Coast</span><h3>Tulia Zanzibar, Zuri Zanzibar, or The Residence Zanzibar</h3><em>Boutique · similar coastal category</em><strong>Nights 3 to 7</strong></article>
      </div></div></section>

      <section className="restoration-dates"><div><p className="section-label">Travel Dates</p><h2>When would you begin?</h2><p>This journey runs year-round. Pricing shifts by season, not by experience quality, so tell us your preferred window and we&apos;ll confirm exact villa and spa availability before anything is booked.</p><form action="/request" method="get"><label>Preferred start date<input type="date" name="start-date" /></label><label>Traveling as<select name="party" defaultValue="2 people sharing"><option>Solo traveler</option><option>2 people sharing</option><option>3 to 4 people</option><option>5 to 8 people</option><option>9+ people</option></select></label><input type="hidden" name="journey" value="pure-decompression" /><input type="hidden" name="name" value="Pure Decompression" /><input type="hidden" name="destination" value="Zanzibar" /><input type="hidden" name="nights" value="6" /><input type="hidden" name="price" value="$14,033" /><button type="submit">Plan Pure Decompression privately →</button></form><p className="restoration-seasons"><b>High</b> July, August, September, October &nbsp;&nbsp; <b>Shoulder</b> January, February, June, November, December &nbsp;&nbsp; <b>Low / Green</b> March, April, May</p></div></section>

      <JourneyProof arc="exhausted" />

<section className="restoration-price"><div><div><p className="section-label">Investment</p><h2>Six nights. One island. The full exhale.</h2></div><div><small>From</small><strong>$14,033</strong><span>per person · prices vary by season</span><JourneyPricingNote /><Link className="button button-outline-dark" href="/request?journey=pure-decompression&name=Pure%20Decompression&destination=Zanzibar&nights=6&price=%2414%2C033&conversation=private-call">Request a private call</Link></div></div></section>
    <JourneyTrustLayer />
    <JourneyInclusions included="Private transfers, all experiences, meals where indicated, Signature Rituals, and Ryravel host support are included." excluded="International flights not included." />
    <JourneyReturn />

      <section className="restoration-months"><div><p className="section-label">Prices by Month</p><h2>Exhausted, The Restoration · 6 Nights · Zanzibar Only</h2><p>International flights are not included. Prices are per person based on two people sharing. All 12 months are available. Prices vary by season, not by experience quality.</p><div className="restoration-month-grid">{months.map(([month, season]) => <article className={season} key={month}><span>{month}</span></article>)}</div><p className="restoration-month-legend">High &nbsp;July · August · September · October&nbsp;&nbsp;&nbsp; Shoulder &nbsp;January · February · June · November · December&nbsp;&nbsp;&nbsp; Low &nbsp;March · April · May</p></div></section>

      <ExhaustedAlternatives currentSlug="pure-decompression" />
      <JourneyPolicyLinks />
      <section className="restoration-closing"><Link href="/journeys">← Back to all journeys</Link><p>&quot;I came to prove stillness wasn&apos;t for me.<br />Six nights in, I stopped trying to prove anything.&quot;</p><span>, Ryravel · Stillness is the only luxury left.</span></section>
    </main>
  );
}
