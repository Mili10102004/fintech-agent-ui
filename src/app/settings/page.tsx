"use client";

import { ProtectedShell } from "@/components/protected-shell";
import { useAppState } from "@/lib/app-state";

export default function SettingsPage() {
  const { settings, updateSettings } = useAppState();

  return (
    <ProtectedShell>
      <div className="aw-header">
        <div className="aw-title-block">
          <span className="aw-icon compliance">ST</span>
          <div>
            <div className="aw-agent-label">Workspace</div>
            <h2 className="aw-name">Settings</h2>
          </div>
        </div>
      </div>
      <div className="aw-body">
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Notifications</div>
            <div className="aw-field-row">
              <label>
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(event) =>
                    updateSettings({ notifications: event.currentTarget.checked })
                  }
                />{" "}
                Real-time notifications
              </label>
            </div>
            <div className="aw-field-row">
              <label>
                <input
                  type="checkbox"
                  checked={settings.weeklyDigest}
                  onChange={(event) =>
                    updateSettings({ weeklyDigest: event.currentTarget.checked })
                  }
                />{" "}
                Weekly digest email
              </label>
            </div>
          </div>
        </div>
        <div className="aw-col">
          <div className="aw-card">
            <div className="aw-card-title">Platform</div>
            <div className="aw-field-row">
              <label>
                <input
                  type="checkbox"
                  checked={settings.liveMonitoring}
                  onChange={(event) =>
                    updateSettings({ liveMonitoring: event.currentTarget.checked })
                  }
                />{" "}
                Live monitoring
              </label>
            </div>
            <div className="aw-field">
              <label>Theme</label>
              <select
                value={settings.theme}
                onChange={(event) =>
                  updateSettings({
                    theme: event.currentTarget.value as "classic" | "light",
                  })
                }
              >
                <option value="classic">Classic</option>
                <option value="light">Light</option>
              </select>
              <p className="aw-card-sub" style={{ marginTop: "0.5rem" }}>
                Classic keeps the original Chanakya palette. Light uses the same
                visual language with a brighter workspace surface.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ProtectedShell>
  );
}
