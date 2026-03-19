"use client";

import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function ResearchAgentPage() {
  const { researchBriefs, researchStatus, fetchResearch } = useAppState();

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon research">RS</span>
          <div>
            <div className="aw-agent-label">Agent 02 | Market Intelligence</div>
            <h2 className="aw-name">Research Agent</h2>
          </div>
          <span className="aw-badge running">{researchStatus}</span>
        </div>
      </div>
      <div className="aw-body">
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Market briefings</div>
            <p className="aw-card-sub">
              Pull a fresh set of market, macro, and filing summaries for the research desk.
            </p>
            <button className="aw-btn-run" onClick={fetchResearch}>
              Fetch and analyze now
            </button>
          </div>
        </div>
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Latest briefs</div>
            {researchBriefs.length === 0 ? (
              <div className="empty-state">
                No research briefs yet. Fetch a new batch to populate this workspace.
              </div>
            ) : (
              <div className="aw-brief-list">
                {researchBriefs.map((brief) => (
                  <div key={brief.id} className="aw-brief-item">
                    <div className={`aw-brief-tag ${brief.tag.toLowerCase()}`}>
                      {brief.tag}
                    </div>
                    <div className="aw-brief-body">
                      <div className="aw-brief-headline">{brief.headline}</div>
                      <div className="aw-brief-meta">{brief.meta}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedShell>
  );
}
