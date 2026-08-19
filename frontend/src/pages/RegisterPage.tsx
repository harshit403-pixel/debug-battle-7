import { FormEvent, useState } from "react";
import { Link } from "react-router";
import { getApiErrorMessage } from "../api/errors";

export default function RegisterPage({ onSubmit }: { onSubmit: (name: string, email: string, password: string) => Promise<void> }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setLoading(true);
    try { await onSubmit(name, email, password); } catch (e: any) {
      setError(getApiErrorMessage(e, "Registration failed"));
    } finally { setLoading(false); }
  };
  return <section className="auth-card">
    <span className="eyebrow">Minimal checkout</span>
    <h1>Create account</h1>
    <p className="muted">A few details and you are ready to shop.</p>
    <form onSubmit={submit} className="stack">
      <input required placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input required type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input required minLength={6} type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      {error && <div className="error">{error}</div>}
      <button className="button" disabled={loading}>{loading ? "Creating…" : "Create account"}</button>
    </form>
    <p className="muted center">Already have an account? <Link to="/login">Sign in</Link></p>
  </section>;
}
