import { useEffect, useState, type ReactNode, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

type Status = { enabled: boolean; verified: boolean };
const API = "/api/community/admin/mfa";

export default function AdminMfaGate({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status | null>(null);
  const [login, setLogin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [secret, setSecret] = useState("");
  const [code, setCode] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetch(API + "/status", { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (controller.signal.aborted) return;
        if (response.status === 401) { setLogin(true); return; }
        if (!response.ok) throw new Error("Unable to verify administrator access.");
        const data = await response.json();
        if (typeof data.enabled !== "boolean" || typeof data.verified !== "boolean") throw new Error("Invalid MFA status response.");
        if (!controller.signal.aborted) setStatus(data);
      })
      .catch(err => { if (!controller.signal.aborted) setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [revision]);

  async function post(endpoint: string, body: object) {
    const response = await fetch(API + endpoint, { method: "POST", credentials: "include",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), cache: "no-store" });
    if (response.status === 401) { setLogin(true); throw new Error("Session expired."); }
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "MFA request failed.");
    return result;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy || !status) return;
    setBusy(true); setError("");
    try {
      if (!status.enabled && !secret) {
        const result = await post("/setup", { password });
        if (typeof result.secret !== "string") throw new Error("Invalid enrollment response.");
        setSecret(result.secret); setPassword("");
      } else {
        const result = await post(status.enabled ? "/verify" : "/confirm", { code });
        if (result.verified !== true) throw new Error("MFA verification not confirmed.");
        setCode(""); setSecret(""); setStatus(null); setLoading(true); setRevision(v => v + 1);
      }
    } catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  if (login) return <Navigate to="/community/admin/login" replace />;
  if (!loading && status?.enabled && status.verified) return <>{children}</>;
  const enrolling = status && !status.enabled && !secret;
  const inputClass = "w-full rounded-lg border bg-background p-3";
  return <div className="flex min-h-screen items-center justify-center bg-muted/30 p-5">
    <section className="w-full max-w-lg space-y-5 rounded-xl border bg-card p-7 shadow-sm">
      <ShieldCheck size={38} className="text-primary" />
      <h1 className="text-2xl font-bold">Administrator Security Verification</h1>
      <p className="text-sm text-muted-foreground">DataCoP requires multi-factor authentication for administrator access.</p>
      {error && <p role="alert" className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {loading ? <p>Checking administrator session...</p> : !status ?
        <button onClick={() => setRevision(v => v + 1)} className="rounded border px-4 py-2">Retry</button> :
        <form onSubmit={submit} className="space-y-4">
          {enrolling ? <>
            <p>Set up an authenticator using your administrator password.</p>
            <label className="block">Administrator password<input className={inputClass} type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} /></label>
          </> : <>
            {secret && <div className="space-y-2 rounded-lg border p-4 text-sm">
              <p>In your authenticator, add a time-based account named DataCoP using this manual setup key. Keep it private. Setup expires after 10 minutes.</p>
              <code className="block break-all font-semibold">{secret}</code>
              <button type="button" className="underline" onClick={() => { setSecret(""); setCode(""); setError(""); }}>Restart enrollment</button>
            </div>}
            <label className="block">Six-digit authenticator code<input className={inputClass} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e => setCode(e.target.value.replace(/[^0-9]/g, ""))} /></label>
          </>}
          <button disabled={busy} className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-50">{busy ? "Verifying..." : enrolling ? "Set Up Authenticator" : "Verify Code"}</button>
        </form>}
      <Link to="/community/admin/login" className="block text-sm font-medium text-primary">Return to administrator login</Link>
    </section>
  </div>;
}
