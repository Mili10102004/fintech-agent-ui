"use client";

import { useState } from "react";
import Link from "next/link";
import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function DashboardPage() {
  const { alerts, user } = useAppState();
  const [exportMessage, setExportMessage] = useState("");
  const pendingAlerts = alerts.filter((alert) => !alert.acknowledged).length;

  return (
    <ProtectedShell>
      <div className="dash-header">
        <div>
          <p className="dash-welcome">
            Good morning, {user?.name?.split(" ")[0] ?? "Manager"}
          </p>
          <h2 className="dash-title">Agent Command Centre</h2>
          <p className="dash-date">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="dash-actions">
          <button
            className="btn-ghost"
            onClick={() =>
              setExportMessage(
                "Export package prepared. Backend delivery can be wired to download PDF, XLSX, and audit logs.",
              )
            }
          >
            Export report
          </button>
          <Link href="/agents/portfolio" className="btn-primary">
            New task
          </Link>
        </div>
      </div>

      {exportMessage ? <div className="status-note">{exportMessage}</div> : null}

      <div className="kpi-strip">
        <div className="kpi-card">
          <div className="kpi-label">AUM Monitored</div>
          <div className="kpi-value">
            Rs 8,240<span className="amount-suffix">Cr</span>
          </div>
          <div className="kpi-delta pos">Up Rs 180Cr this week</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Active Schemes</div>
          <div className="kpi-value">18</div>
          <div className="kpi-delta pos">All in compliance</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Risk Alerts Today</div>
          <div className="kpi-value">{pendingAlerts}</div>
          <div className="kpi-delta neg">Live monitoring enabled</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">SEBI Compliance</div>
          <div className="kpi-value">
            99.7<span className="amount-suffix">%</span>
          </div>
          <div className="kpi-delta pos">No active violations</div>
        </div>
      </div>

      <p className="dashboard-meta">Active Agents</p>
      <div className="overview-agent-strip">
        {[
          ["/agents/portfolio", "Portfolio Agent", "PPO-ready"],
          ["/agents/research", "Research Agent", "Fresh brief available"],
          ["/agents/risk", "Risk Agent", `${pendingAlerts} live alerts`],
          ["/agents/comms", "Communication Agent", "Reports queued"],
          ["/agents/compliance", "Compliance Agent", "0 violations"],
        ].map(([href, title, sub]) => (
          <Link key={title} href={href} className="card card-link">
            <h3>{title}</h3>
            <p>{sub}</p>
          </Link>
        ))}
      </div>
    </ProtectedShell>
  );
}
