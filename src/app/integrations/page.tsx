export default function IntegrationsPage() {
  const integrations = [
    ["NSE", "Live market and filing data"],
    ["BSE", "Exchange updates and scheme feeds"],
    ["AMFI", "Mutual fund reporting alignment"],
    ["Slack", "Internal team alert delivery"],
    ["Email", "Investor communication dispatch"],
    ["S3", "Document storage and retrieval"],
    ["CRM", "Client context sync"],
    ["Internal APIs", "Portfolio and scheme systems"],
  ];

  return (
    <section className="page active page-shell">
      <div className="integrations-hero">
        <p className="eyebrow" style={{ color: "var(--gold)" }}>
          Integrations
        </p>
        <h1>Connect the tools your team already uses.</h1>
        <p>
          Chanakya works best as an operating layer across your market data,
          document systems, investor comms, and internal workflows.
        </p>
      </div>

      <section className="integration-logos">
        <p className="eyebrow">Connected Stack</p>
        <div className="logo-grid">
          {integrations.map(([title, text]) => (
            <div key={title} className="logo-card">
              <div className="logo-icon" style={{ background: "var(--fog-mid)" }}>
                {title[0]}
              </div>
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <div className="hiw-inner">
          <p className="eyebrow">How it works</p>
          <h2>Ingest. Orchestrate. Review.</h2>
          <div className="hiw-cards">
            {[
              ["1", "Connect systems", "Bring in your document, market, and scheme data."],
              ["2", "Run agents", "Agents collaborate across tasks instead of working in isolation."],
              ["3", "Approve outcomes", "Fund managers and compliance keep final approval control."],
            ].map(([num, title, text]) => (
              <div key={num} className="hiw-card">
                <div className="hiw-num">{num}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
