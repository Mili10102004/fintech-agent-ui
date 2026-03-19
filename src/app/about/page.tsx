export default function AboutPage() {
  return (
    <section className="page active page-shell">
      <div className="features-hero">
        <p className="eyebrow">About Chanakya</p>
        <h1>Built for serious investment operations, not generic automation.</h1>
        <p>
          Chanakya is designed around the day-to-day realities of AMC teams:
          decision speed, reviewability, auditability, and compliance.
        </p>
      </div>
      <section className="section">
        <div className="prob-grid">
          <div className="card">
            <p className="eyebrow">Why It Exists</p>
            <h3>Reduce manual drag without losing human control.</h3>
            <p className="inline-note">
              The product is shaped around analyst workflows, fund manager review,
              and compliance oversight rather than generic chatbot UX.
            </p>
          </div>
          <div className="card">
            <p className="eyebrow">Operating Principle</p>
            <h3>Every output should be reviewable and attributable.</h3>
            <p className="inline-note">
              Agents can move work faster, but the final system still keeps context,
              evidence, and approvals visible to the team.
            </p>
          </div>
        </div>
      </section>
      <section className="testimonials">
        <div className="test-inner">
          <h2>What we optimize for</h2>
          <div className="test-grid">
            {[
              "Faster research synthesis",
              "Cleaner portfolio decision trails",
              "Tighter compliance review",
            ].map((item) => (
              <div key={item} className="test-card">
                <div className="quote">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
