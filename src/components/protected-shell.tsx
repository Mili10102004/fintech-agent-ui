"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppState } from "@/lib/app-state";

const sections = [
  {
    label: "Overview",
    items: [{ href: "/dashboard", icon: "HM", label: "Dashboard" }],
  },
  {
    label: "Agents",
    items: [
      { href: "/agents/portfolio", icon: "PF", label: "Portfolio Agent" },
      { href: "/agents/research", icon: "RS", label: "Research Agent" },
      { href: "/agents/risk", icon: "RK", label: "Risk Agent" },
      { href: "/agents/comms", icon: "CM", label: "Communication Agent" },
      { href: "/agents/compliance", icon: "CP", label: "Compliance Agent" },
    ],
  },
  {
    label: "Workspace",
    items: [
      { href: "/documents", icon: "DC", label: "Documents" },
      { href: "/alerts", icon: "AL", label: "Alerts" },
      { href: "/settings", icon: "ST", label: "Settings" },
    ],
  },
];

const mobileItems = sections.flatMap((section) => section.items);

export function ProtectedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { alerts, logout, user } = useAppState();
  const pendingAlerts = alerts.filter((alert) => !alert.acknowledged).length;

  return (
    <div className="page active" style={{ paddingTop: 0 }}>
      <div className="dash-layout">
        <aside className="dash-sidebar">
          <div className="sidebar-scroll">
            {sections.map((section) => (
              <div key={section.label}>
                <p className="sidebar-section-label">{section.label}</p>
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`sidebar-item${pathname === item.href ? " active" : ""}`}
                  >
                    <span className="sidebar-icon">{item.icon}</span>
                    <span className="sidebar-item-label">{item.label}</span>
                    {item.href === "/alerts" && pendingAlerts > 0 ? (
                      <span className="sidebar-alert-count">{pendingAlerts}</span>
                    ) : null}
                  </Link>
                ))}
              </div>
            ))}

            <div className="sidebar-bottom">
              <div className="sidebar-user">
                <div className="sidebar-avatar">
                  {(user?.name ?? "A")
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <div className="sidebar-user-name">{user?.name ?? "User"}</div>
                  <div className="sidebar-user-role">
                    Fund Manager | {user?.amc ?? "Chanakya"}
                  </div>
                </div>
              </div>
              <button
                className="sidebar-logout"
                onClick={() => {
                  logout();
                  router.push("/");
                }}
              >
                Back to landing | Log out
              </button>
            </div>
          </div>
        </aside>

        <main className="dash-main">
          <div className="dash-mobile-nav" aria-label="Workspace navigation">
            {mobileItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`dash-mobile-link${pathname === item.href ? " active" : ""}`}
              >
                <span className="dash-mobile-icon">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
          <div className="dash-main-inner">{children}</div>
        </main>
      </div>
    </div>
  );
}
