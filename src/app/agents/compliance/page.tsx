"use client";

import { useState } from "react";
import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function ComplianceAgentPage() {
  const { complianceScan, scanCompliance } = useAppState();
  const [text, setText] = useState("");

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon compliance">CP</span>
          <div>
            <div className="aw-agent-label">Agent 05 | Regulatory Watchdog</div>
            <h2 className="aw-name">Compliance Agent</h2>
          </div>
          <span className="aw-badge running">Monitoring</span>
        </div>
      </div>
      <div className="aw-body">
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Scan communication for compliance</div>
            <p className="aw-card-sub">
              Paste draft output and scan it against compliance rules.
            </p>
            <textarea
              className="aw-textarea"
              rows={6}
              value={text}
              placeholder="Paste recommendation, report, or client communication here..."
              onChange={(event) => setText(event.currentTarget.value)}
            />
            <button className="aw-btn-run" onClick={() => scanCompliance(text)}>
              Scan for violations
            </button>
            {complianceScan ? (
              <div className="aw-compliance-result">
                <div className={`aw-cr-header ${complianceScan.passed ? "ok" : "fail"}`}>
                  {complianceScan.passed ? "Passed" : "Warning"} |{" "}
                  {complianceScan.message}
                </div>
                <div className="aw-cr-details">{complianceScan.details}</div>
                <div className="aw-cr-footer">
                  Logged | {complianceScan.timestamp} | Arjun Rao
                </div>
              </div>
            ) : (
              <div className="empty-state">
                Paste a draft recommendation, report, or investor note to run a compliance scan.
              </div>
            )}
          </div>
        </div>
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Regulatory checklist</div>
            <div className="aw-checklist">
              <div className="aw-check-row pass">
                <span className="aw-cr-icon">OK</span> Risk disclosure present
              </div>
              <div className="aw-check-row pass">
                <span className="aw-cr-icon">OK</span> No guaranteed return claims
              </div>
              <div className="aw-check-row pass">
                <span className="aw-cr-icon">OK</span> SEBI registration number included
              </div>
              <div className="aw-check-row warn">
                <span className="aw-cr-icon">!</span> Scheme mandate cross-check pending
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedShell>
  );
}
