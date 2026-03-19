"use client";

import { useAppState } from "@/lib/app-state";

export default function PricingPage() {
  const { isAnnual, toggleBilling } = useAppState();

  return (
    <section className="page active page-shell">
      <div className="features-hero">
        <p className="eyebrow">Pricing</p>
        <h1>Start small, expand as your AMC workflow matures.</h1>
        <p>Choose monthly for flexibility or annual billing for a lower effective rate.</p>
      </div>

      <section className="section">
        <div className="card" style={{ textAlign: "center" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
              marginBottom: "2rem",
              flexWrap: "wrap",
            }}
          >
            <button
              id="monthly-label"
              className={`btn-ghost${!isAnnual ? " active" : ""}`}
              onClick={() => isAnnual && toggleBilling()}
            >
              Monthly
            </button>
            <button id="billing-toggle" className="btn-primary" onClick={toggleBilling}>
              {isAnnual ? "Switch to monthly" : "Switch to annual"}
            </button>
            <button
              id="annual-label"
              className={`btn-ghost${isAnnual ? " active" : ""}`}
              onClick={() => !isAnnual && toggleBilling()}
            >
              Annual
            </button>
          </div>
          <div className="prob-grid">
            <div className="card">
              <p className="eyebrow">Starter</p>
              <h2>Free</h2>
              <p className="muted-copy">
                Limited research access and manual dashboard workflows.
              </p>
            </div>
            <div className="card" style={{ borderColor: "var(--gold)" }}>
              <p className="eyebrow">Pro</p>
              <h2>
                Rs {isAnnual ? "14,400" : "18,000"}
                <span className="amount-suffix">/month</span>
              </h2>
              <p id="pro-period" className="muted-copy">
                {isAnnual ? "per month | billed annually" : "per month | billed monthly"}
              </p>
            </div>
            <div className="card">
              <p className="eyebrow">Enterprise</p>
              <h2>Custom</h2>
              <p className="muted-copy">
                White-labeling, custom integrations, and priority onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
