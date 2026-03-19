"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppState } from "@/lib/app-state";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAppState();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [amc, setAmc] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    const result = signup({ name, email, amc, password });
    if (!result.ok) {
      setError(result.error ?? "Unable to sign up.");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <section className="page active page-shell">
      <div className="auth-page">
        <div className="auth-card">
          <p className="auth-logo">
            Chana<span>kya</span>
          </p>
          <p className="auth-tagline">Automate your AMC. Start free today.</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="signup-name">Full Name</label>
              <input
                id="signup-name"
                value={name}
                onChange={(event) => {
                  setName(event.currentTarget.value);
                  setError("");
                }}
                placeholder="Arjun Rao"
              />
            </div>
            <div className="form-group">
              <label htmlFor="signup-email">Work Email</label>
              <input
                id="signup-email"
                value={email}
                onChange={(event) => {
                  setEmail(event.currentTarget.value);
                  setError("");
                }}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="signup-amc">AMC / Fund House Name</label>
              <input
                id="signup-amc"
                value={amc}
                onChange={(event) => {
                  setAmc(event.currentTarget.value);
                  setError("");
                }}
                placeholder="Pinnacle AMC Pvt. Ltd."
              />
            </div>
            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.currentTarget.value);
                  setError("");
                }}
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
              />
            </div>
            <div className="form-group">
              <label htmlFor="signup-confirm-password">Confirm Password</label>
              <input
                id="signup-confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.currentTarget.value);
                  setError("");
                }}
                placeholder="Repeat password"
                autoComplete="new-password"
              />
            </div>
            {error ? <p className="field-error show">{error}</p> : null}
            <button className="btn-auth" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Free Account"}
            </button>
          </form>
          <div className="auth-terms">
            By signing up, you agree to our <a>Terms of Service</a> and{" "}
            <a>Privacy Policy</a>.
          </div>
          <div className="auth-switch">
            Already have an account? <Link href="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
