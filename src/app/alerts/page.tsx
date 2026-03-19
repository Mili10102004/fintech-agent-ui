"use client";

import Link from "next/link";
import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function AlertsPage() {
  const { alerts, acknowledgeAlert } = useAppState();
  const activeAlerts = alerts.filter((alert) => !alert.acknowledged);
  const acknowledgedAlerts = alerts.filter((alert) => alert.acknowledged);

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon risk">AL</span>
          <div>
            <div className="aw-agent-label">Workspace</div>
            <h2 className="aw-name">Alerts</h2>
          </div>
        </div>
      </div>
      <div className="aw-card">
        <div className="aw-card-title">Live risk and workflow alerts</div>
        {activeAlerts.length === 0 ? (
          <div className="empty-state">
            You&apos;re all caught up. New risk and workflow alerts will appear here as they arrive.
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
        {acknowledgedAlerts.length > 0 ? (
          <>
            <div className="aw-card-title" style={{ marginTop: "1.5rem" }}>
              Acknowledged
            </div>
            {acknowledgedAlerts.map((alert) => (
              <div key={alert.id} className="aw-alert-item aw-alert-item-muted">
                <div className={`aw-alert-badge ${alert.level.toLowerCase()}`}>
                  {alert.level}
                </div>
                <div className="aw-alert-content">
                  <div className="aw-alert-msg">{alert.message}</div>
                  <div className="aw-alert-actions">
                    <Link href={alert.route} className="aw-btn-sm">
                      Open
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : null}
      </div>
    </ProtectedShell>
  );
}
