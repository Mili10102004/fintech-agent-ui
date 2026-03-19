"use client";

import { useState } from "react";
import Link from "next/link";
import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function RiskAgentPage() {
  const { alerts, acknowledgeAlert, runStressTest, stressResult } = useAppState();
  const [scenario, setScenario] = useState("Market Crash (-20%)");
  const activeAlerts = alerts.filter((alert) => !alert.acknowledged);
  const pendingAlerts = activeAlerts.length;

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon risk">RK</span>
          <div>
            <div className="aw-agent-label">Agent 03 | Live Monitoring</div>
            <h2 className="aw-name">Risk Agent</h2>
          </div>
          <span className="aw-badge running">{pendingAlerts} active alerts</span>
        </div>
      </div>
      <div className="aw-body">
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Stress test simulator</div>
            <div className="aw-field">
              <label>Scenario</label>
              <select
                value={scenario}
                onChange={(event) => setScenario(event.currentTarget.value)}
              >
                <option>Market Crash (-20%)</option>
                <option>Rate Hike (+200bps)</option>
                <option>Geopolitical Event</option>
                <option>Currency Depreciation (-10%)</option>
                <option>Liquidity Crisis</option>
              </select>
            </div>
            <button className="aw-btn-run danger" onClick={() => runStressTest(scenario)}>
              Run stress test
            </button>
            {stressResult ? (
              <div className="aw-stress-result">
                <div className="aw-stress-row">
                  <span>Estimated drawdown</span>
                  <strong className="neg">{stressResult}</strong>
                </div>
                <div className="aw-stress-row">
                  <span>VaR breach</span>
                  <strong className="neg">Yes - exceeds threshold</strong>
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Active alerts</div>
            {activeAlerts.length === 0 ? (
              <div className="empty-state">
                No active alerts right now. Monitoring remains live across the tracked schemes.
              </div>
            ) : (
              activeAlerts.map((alert) => (
                <div key={alert.id} className="aw-alert-item">
                  <div className={`aw-alert-badge ${alert.level.toLowerCase()}`}>
                    {alert.level}
                  </div>
                  <div className="aw-alert-content">
                    <div className="aw-alert-msg">{alert.message}</div>
                    <div className="aw-alert-actions">
                      <button
                        className="aw-btn-sm approve"
                        onClick={() => acknowledgeAlert(alert.id)}
                      >
                        Acknowledge
                      </button>
                      <Link href={alert.route} className="aw-btn-sm">
                        Open
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </ProtectedShell>
  );
}
