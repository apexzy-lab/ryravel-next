export default function JourneyPhaseOverview({ phases }) {
  return <div className="journey-phase-overview" aria-label="Journey phases">
    {phases.map((phase, index) => <div className="journey-phase-card" key={phase}>
      <span>Phase {String(index + 1).padStart(2, "0")}</span>
      <h3>{phase}</h3>
    </div>)}
  </div>;
}
