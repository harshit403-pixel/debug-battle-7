import { FormEvent, useState } from "react";
import { Link } from "react-router";
import { getApiErrorMessage } from "../api/errors";

export default function LoginPage({ onSubmit }: { onSubmit: (email: string, password: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setLoading(true);
    try { await onSubmit(email, password); } catch (e: any) {
      setError(getApiErrorMessage(e, "Login failed"));
    } finally { setLoading(false); }
  };

  return <section className="auth-card">
    <span className="eyebrow">Welcome back</span>
    <h1>Sign in</h1>
    <p className="muted">Use your account to continue shopping.</p>
    <form onSubmit={submit} className="stack">
      <input required type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input required type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      {error && <div className="error">{error}</div>}
      <button className="button" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
    </form>
    <p className="muted center">New here? <Link to="/register">Create an account</Link></p>
  </section>;
}
