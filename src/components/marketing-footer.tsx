"use client";

import { useState } from "react";

export function MarketingFooter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <section className="footer-cta">
        <h2>See Chanakya inside your AMC workflow</h2>
        <p>
          Join the waitlist for guided onboarding, agent setup, and live
          workspace migration.
        </p>
        <div className="email-row">
          <input
            id="footer-email"
            type="email"
            placeholder="you@yourfund.com"
            value={email}
            onChange={(event) => {
              setEmail(event.currentTarget.value);
              setMessage("");
            }}
          />
          <button
            className="btn-ink"
            onClick={() => {
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                setMessage("Please enter a valid email address.");
                return;
              }
              setMessage("You're on the list. We'll be in touch shortly.");
              setEmail("");
            }}
          >
            Join Waitlist
          </button>
        </div>
        {message ? (
          <p className={`status-note${message.startsWith("Please") ? " warn" : " success"}`}>
            {message}
          </p>
        ) : null}
      </section>
      <footer className="footer-bar">
        <div className="footer-logo">Chanakya</div>
        <div className="footer-links">
          <span>SEBI-ready workflows</span>
          <span>Real-time agent workspace</span>
          <span>Built in Next.js</span>
        </div>
      </footer>
    </>
  );
}
