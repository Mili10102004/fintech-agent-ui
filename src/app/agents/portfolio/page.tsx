"use client";

import { useState } from "react";
import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function PortfolioAgentPage() {
  const {
    recommendationVisible,
    recommendationStatus,
    runSimulation,
    approveRecommendation,
    rejectRecommendation,
  } = useAppState();
  const [horizon, setHorizon] = useState(5);
  const [targetReturn, setTargetReturn] = useState(14);
  const [equity, setEquity] = useState(60);
  const [debt, setDebt] = useState(25);
  const [gold, setGold] = useState(10);
  const [cash, setCash] = useState(5);
  const allocations = [
    { label: "Equity", value: equity, setValue: setEquity },
    { label: "Debt", value: debt, setValue: setDebt },
    { label: "Gold", value: gold, setValue: setGold },
    { label: "Cash", value: cash, setValue: setCash },
  ];

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon portfolio">PF</span>
          <div>
            <div className="aw-agent-label">Agent 01 | Portfolio Construction</div>
            <h2 className="aw-name">Portfolio Agent</h2>
          </div>
          <span className="aw-badge running">Ready</span>
        </div>
      </div>

      <div className="aw-body">
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Strategy controls</div>
            <div className="aw-field">
              <label>Investment Horizon: {horizon} yr</label>
              <input
                type="range"
                min="1"
                max="10"
                value={horizon}
                onChange={(event) => setHorizon(Number(event.currentTarget.value))}
              />
            </div>
            <div className="aw-field">
              <label>Target Return: {targetReturn}%</label>
              <input
                type="range"
                min="8"
                max="20"
                value={targetReturn}
                onChange={(event) =>
                  setTargetReturn(Number(event.currentTarget.value))
                }
              />
            </div>
            {allocations.map(({ label, value, setValue }) => (
              <div key={label} className="aw-field">
                <label>
                  {label}: {value}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={value}
                  onChange={(event) => setValue(Number(event.currentTarget.value))}
                />
              </div>
            ))}
            <button className="aw-btn-run" onClick={runSimulation}>
              Run PPO simulation
            </button>
          </div>
        </div>

        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Allocation heatmap</div>
            <div className="aw-heatmap">
              {[
                ["Equity", `${equity}%`, "#2E7D32"],
                ["Debt", `${debt}%`, "#1565C0"],
                ["Gold", `${gold}%`, "#C9A84C"],
                ["Cash", `${cash}%`, "#8A8878"],
              ].map(([label, width, color]) => (
                <div
                  key={label}
                  className="hm-cell"
                  style={{ ["--bg" as string]: color, ["--w" as string]: width }}
                >
                  <span>{label}</span>
                  <strong>{width}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="aw-card">
            <div className="aw-card-title">Recommendation</div>
            <div
              className={`status-note${
                recommendationVisible ? " success" : recommendationStatus.includes("dismissed") ? " warn" : ""
              }`}
            >
              {recommendationStatus}
            </div>
            {recommendationVisible ? (
              <div>
                <p className="inline-note">
                  Increase private bank exposure by 3%, trim IT by 2%, and add 1%
                  gold hedge to improve downside resilience.
                </p>
                <div className="aw-rp-actions">
                  <button className="aw-btn-sm approve" onClick={approveRecommendation}>
                    Approve
                  </button>
                  <button className="aw-btn-sm" onClick={rejectRecommendation}>
                    Reject
                  </button>
                </div>
              </div>
            ) : (
              <div className="aw-reco-status">Awaiting your next simulation.</div>
            )}
          </div>
        </div>
      </div>
    </ProtectedShell>
  );
}
