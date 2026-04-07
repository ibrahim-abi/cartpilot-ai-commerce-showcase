const metricCards = [
  { label: "Revenue trend", value: "+18.4%", note: "week-over-week growth from AI-assisted merchandising" },
  { label: "Forecast accuracy", value: "92%", note: "demand model confidence across top-selling SKUs" },
  { label: "Churn risk", value: "143", note: "high-risk customers identified for retention flows" },
  { label: "Support deflection", value: "61%", note: "routine order and policy requests resolved automatically" },
];

const insightTrail = [
  "Sales velocity is up in repeat buyers after the recommendation layer was enabled.",
  "Inventory risk is rising in the top two accessory bundles ahead of the next campaign.",
  "Support volume is dropping for shipping questions after order-aware automation went live.",
];

export function AnalyticsShowcase() {
  return (
    <section className="analytics-shell">
      <div className="analytics-summary">
        <p className="eyebrow">Analytics Engine</p>
        <h3>See the patterns behind growth before they become obvious.</h3>
        <p>
          Every dashboard element is designed to answer a practical commerce question: what changed, who is affected,
          what likely caused it, and what your team should do next.
        </p>
      </div>

      <div className="analytics-board">
        <div className="analytics-chart">
          <div className="chart-header">
            <span>Performance Pulse</span>
            <strong>Q2 Revenue Lift</strong>
          </div>
          <div className="chart-bars" aria-hidden="true">
            <span style={{ height: "48%" }} />
            <span style={{ height: "64%" }} />
            <span style={{ height: "57%" }} />
            <span style={{ height: "80%" }} />
            <span style={{ height: "68%" }} />
            <span style={{ height: "92%" }} />
          </div>
          <p>AI-linked merchandising and lifecycle improvements steadily raised conversion quality over the quarter.</p>
        </div>

        <div className="metric-grid">
          {metricCards.map((card) => (
            <article key={card.label} className="metric-card">
              <p>{card.label}</p>
              <h4>{card.value}</h4>
              <span>{card.note}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="insight-strip">
        {insightTrail.map((item, index) => (
          <article key={item} className="insight-card">
            <span>{`0${index + 1}`}</span>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
