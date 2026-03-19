"use client";

import Link from "next/link";
import { useAppState } from "@/lib/app-state";

export default function HomePage() {
  const { isAnnual } = useAppState();

  return (
    <section className="page active page-shell compact">
      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="hero-eyebrow">For Mid-Tier AMCs & Fund Houses</p>
            <h1>
              AI Agents for
              <br />
              <em>AMC Automation</em>
            </h1>
            <p className="hero-sub">
              Portfolio optimization, deep research, risk monitoring and
              compliance, powered by specialized AI agents working together.
            </p>
            <div className="hero-btns">
              <Link href="/signup" className="btn-primary">
                Get Started Free
              </Link>
              <Link href="/features" className="btn-outline">
                Explore Features
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-dash-top">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="mini-chart">
              <p
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: "6px",
                  letterSpacing: "1px",
                }}
              >
                PORTFOLIO PERFORMANCE
              </p>
              <div className="chart-bars">
                {[35, 48, 42, 60, 55, 72, 68, 80, 90, 100].map((height, index) => (
                  <div
                    key={height}
                    className={`bar${index === 4 || index > 7 ? " hi" : ""}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="agent-pills">
              <span className="agent-pill active">Research Agent live</span>
              <span className="agent-pill">Portfolio Agent</span>
              <span className="agent-pill active">Risk Monitor live</span>
              <span className="agent-pill">Compliance</span>
              <span className="agent-pill">Reporting</span>
            </div>
            <div className="ticker-row">
              <div className="ticker-item">
                <span className="sym">NIFTY50</span>
                <span className="val">22,430</span>
                <span className="chg">+1.2%</span>
              </div>
              <div className="ticker-item">
                <span className="sym">HDFC</span>
                <span className="val">1,682</span>
                <span className="chg neg">-0.4%</span>
              </div>
              <div className="ticker-item">
                <span className="sym">RELIANCE</span>
                <span className="val">2,910</span>
                <span className="chg">+0.8%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="stats-inner">
          <div className="stat-item">
            <span className="stat-num">Rs 8,240Cr</span>
            <span className="stat-label">AUM Monitored</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">18</span>
            <span className="stat-label">Active Schemes</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">99.7%</span>
            <span className="stat-label">Compliance Score</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">5</span>
            <span className="stat-label">AI Agents</span>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Problem / Solution</p>
        <h2>Manual AMC workflows don&apos;t scale.</h2>
        <div className="gold-line"></div>
        <p className="section-copy">
          Chanakya replaces spreadsheet chains and disconnected tools with a
          coordinated operating layer for portfolio, research, risk,
          communications, and compliance.
        </p>

        <div className="prob-grid">
          {[
            [
              "Slow analysis loops",
              "Analysts spend hours stitching together filings, notes, and portfolio trackers.",
            ],
            [
              "Reactive compliance",
              "Risk and compliance teams often review after outputs are already drafted.",
            ],
            [
              "Fragmented reporting",
              "Investor updates, internal reviews, and portfolio actions live in different tools.",
            ],
            [
              "Hidden execution drag",
              "Teams lose time to repetitive work that should be automated and auditable.",
            ],
          ].map(([title, text]) => (
            <div key={title} className="prob-card">
              <div className="icon">*</div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="sol-grid">
          {[
            "Portfolio Agent",
            "Research Agent",
            "Risk Agent",
            "Communication Agent",
            "Compliance Agent",
          ].map((item) => (
            <div key={item} className="sol-card">
              <div className="sol-icon">AI</div>
              <h4>{item}</h4>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <div className="test-inner">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>
            Testimonials
          </p>
          <h2>Trusted by teams who need faster decisions and tighter controls.</h2>
          <div className="test-grid">
            {[
              [
                "Chanakya cut our research synthesis time from hours to minutes while keeping the outputs reviewable.",
                "Meera Shah",
                "Head of Strategy",
              ],
              [
                "We finally have portfolio, risk and compliance operating inside one visible workflow.",
                "Arjun Rao",
                "Fund Manager",
              ],
              [
                "The dashboard feels like a command center instead of a patchwork of tools.",
                "Naveen Iyer",
                "COO",
              ],
            ].map(([quote, name, role]) => (
              <div key={name} className="test-card">
                <div className="quote">&quot;{quote}&quot;</div>
                <div className="test-author">
                  <div className="test-avatar">
                    {name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="test-name">{name}</div>
                    <div className="test-role">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="test-logos">
            <span className="test-logo">PINNACLE AMC</span>
            <span className="test-logo">AURORA FUNDS</span>
            <span className="test-logo">MERIDIAN CAPITAL</span>
            <span className="test-logo">ATLAS WEALTH</span>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="card">
          <p className="eyebrow">Live Pricing</p>
          <h3 style={{ marginBottom: "0.75rem" }}>Starter pricing that grows with your team</h3>
          <p className="inline-note">
            {isAnnual
              ? "Annual billing is active, reducing the Pro plan to Rs 14,400 per month."
              : "Monthly billing is active, keeping the Pro plan at Rs 18,000 per month."}
          </p>
          <Link href="/pricing" className="btn-primary">
            View Pricing
          </Link>
        </div>
      </section>
    </section>
  );
}
