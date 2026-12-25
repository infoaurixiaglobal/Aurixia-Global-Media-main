import { Counter } from "./Reveal";

export default function Stats() {
  return (
    <section className="stats">
      <div className="wrap stats-grid">
        <div className="stat"><Counter to={12} /><span>Core services</span></div>
        <div className="stat"><Counter to={3} /><span>Science · Craft · Ownership</span></div>
        <div className="stat"><Counter to={4} /><span>Process stages, Discover to Scale</span></div>
        <div className="stat"><Counter to={3} /><span>Strategy, design &amp; technology, united</span></div>
      </div>
    </section>
  );
}
