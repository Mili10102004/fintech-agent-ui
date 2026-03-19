export default function FeaturesPage() {
  const agents = [
    {
      eyebrow: "Agent 01",
      title: "Portfolio Agent",
      text: "Runs optimization scenarios, recommends rebalancing, and keeps the action trail reviewable.",
      stats: ["PPO scenario engine", "Allocation tuning", "Human approval flow"],
    },
    {
      eyebrow: "Agent 02",
      title: "Research Agent",
      text: "Synthesizes filings, notes, market updates, and macro signals into concise investment briefs.",
      stats: ["Live briefing feed", "Source tracking", "Faster analyst workflows"],
    },
    {
      eyebrow: "Agent 03",
      title: "Risk Agent",
      text: "Monitors VaR, stress scenarios, concentration, liquidity, and surfaces alerts before they escalate.",
      stats: ["Stress testing", "Heatmaps", "Actionable alerts"],
    },
    {
      eyebrow: "Agent 04",
      title: "Communication Agent",
      text: "Generates investor-ready reports and enables document Q&A with source-backed responses.",
      stats: ["Report generation", "RAG document assistant", "Audit visibility"],
    },
    {
      eyebrow: "Agent 05",
      title: "Compliance Agent",
      text: "Checks outputs against compliance guidelines and keeps a clean audit trail for every action.",
      stats: ["Violation scanning", "Checklist enforcement", "Daily audit logs"],
    },
  ];

  return (
    <section className="page active page-shell">
      <div className="features-hero">
        <p className="eyebrow">Platform Capabilities</p>
        <h1>Five specialized agents, one operating system.</h1>
        <p>
          Chanakya gives AMC teams a structured workflow across portfolio,
          research, risk, communications, and compliance.
        </p>
      </div>

      {agents.map((agent, index) => (
        <section
          key={agent.title}
          className={`agent-section${index % 2 === 1 ? " reverse" : ""}`}
        >
          <div className="agent-info">
            <p className="eyebrow">{agent.eyebrow}</p>
            <h2>{agent.title}</h2>
            <p>{agent.text}</p>
            <ul className="feature-list">
              {agent.stats.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="agent-visual">
            <div className="av-label">{agent.title}</div>
            <div className="av-metric">
              {["+14.2%", "42 briefs", "3 alerts", "240 sends", "99.7%"][index]}
            </div>
            <div className="av-sub">Live output snapshot from the agent workspace</div>
            <div className="av-bars">
              {[76, 58, 84].map((width, barIndex) => (
                <div key={width} className="av-bar-row">
                  <span>Signal {barIndex + 1}</span>
                  <div className="av-bar-track">
                    <div
                      className={`av-bar-fill${barIndex === 0 ? "" : barIndex === 1 ? " med" : " lo"}`}
                      style={{ width: `${width}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <hr className="divider" />

      <section className="workflow-section">
        <div className="workflow-inner">
          <p className="eyebrow">Workflow</p>
          <h2>Analysts, agents, and approvals move in one connected loop.</h2>
          <div className="workflow-flow">
            {["Input", "Research", "Portfolio", "Compliance", "Dispatch"].map(
              (item, index) => (
                <div key={item} className="workflow-step">
                  <div className={`flow-node${item === "Compliance" ? " center" : ""}`}>
                    <div className="fn-icon">Node</div>
                    <h4>{item}</h4>
                    <p>{index === 0 ? "Task enters workspace" : "Output remains reviewable"}</p>
                  </div>
                  {index < 4 ? <div className="flow-arrow">{">"}</div> : null}
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </section>
  );
}
