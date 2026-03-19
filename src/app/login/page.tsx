"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppState } from "@/lib/app-state";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error ?? "Unable to sign in.");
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
          <p className="auth-tagline">Sign in to your AMC command center.</p>
          {notice ? <p className="auth-notice">{notice}</p> : null}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Work Email</label>
              <input
                id="login-email"
                type="email"
                value={email}
                placeholder="you@example.com"
                autoComplete="email"
                onChange={(event) => {
                  setEmail(event.currentTarget.value);
                  setError("");
                  setNotice("");
                }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={password}
                placeholder="Enter your password"
                autoComplete="current-password"
                onChange={(event) => {
                  setPassword(event.currentTarget.value);
                  setError("");
                  setNotice("");
                }}
              />
            </div>
            {error ? <p className="field-error show">{error}</p> : null}
            <button className="btn-auth" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
          <div className="form-row">
            <label className="remember-row">
              <input type="checkbox" className="checkbox-inline" /> Remember me
            </label>
            <button
              type="button"
              className="forgot-link"
              onClick={() =>
                setNotice(
                  "Password reset can be connected later. For now, create a new account or sign in with your saved credentials.",
                )
              }
            >
              Forgot password?
            </button>
          </div>
          <div className="auth-switch">
            Don&apos;t have an account? <Link href="/signup">Create one free</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
