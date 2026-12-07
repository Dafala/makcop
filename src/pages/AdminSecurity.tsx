import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Smartphone, ArrowLeft } from "lucide-react";
import { communityApi } from "@/lib/communityApi";
import { toDataURL } from "qrcode";

export default function AdminSecurity() {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [secret, setSecret] = useState("");
  const [qr, setQr] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    communityApi<{ enabled: boolean }>("/admin/mfa/status")
      .then(data => {
        if (typeof data.enabled !== "boolean") {
          throw new Error("Invalid MFA response.");
        }
        setEnabled(data.enabled);
      })
      .catch(err => setError(err.message));
  }, []);

  async function setup() {
    setBusy(true);
    setError("");
    setSecret("");
    setQr("");
    setCode("");

    try {
      const data = await communityApi<{
        secret: string;
        uri: string;
      }>("/admin/mfa/setup", {
        method: "POST",
        body: JSON.stringify({ password })
      });

      const image = await toDataURL(data.uri, { width: 240 });

      setSecret(data.secret);
      setQr(image);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Setup failed.");
    } finally {
      setPassword("");
      setBusy(false);
    }
  }

  async function confirm() {
    setBusy(true);
    setError("");

    try {
      const data = await communityApi<{ enabled: boolean; message: string }>(
        "/admin/mfa/confirm", {
          method: "POST",
          body: JSON.stringify({ code })
        }
      );

      if (data.enabled !== true) {
        throw new Error("MFA confirmation failed.");
      }

      setEnabled(true);
      setSecret("");
      setQr("");
      setCode("");
      setNotice(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-[#800020] text-white p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck size={32} />
          <h1 className="text-2xl font-bold">Security Settings</h1>
        </div>
        <p className="mt-2">DataCoP Administrator Security</p>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <Link to="/community/admin"
          className="flex items-center gap-2 text-[#800020] mb-6">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="bg-white border rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-4 mb-6">
            <Smartphone size={36} className="text-[#800020]" />
            <div>
              <h2 className="text-xl font-bold">
                Multi-Factor Authentication
              </h2>
              <p className="text-slate-500">
                Protect your administrator account.
              </p>
            </div>
          </div>

          {error && (
            <div role="alert" className="bg-red-50 text-red-800 p-4 rounded-lg mb-4">
              {error}
            </div>
          )}

          {notice && (
            <div role="status" className="bg-green-50 text-green-800 p-4 rounded-lg mb-4">
              {notice}
            </div>
          )}

          {enabled === null && !error && <p>Checking MFA status...</p>}

          {enabled === true && (
            <div className="bg-green-50 border border-green-200 text-green-800 p-5 rounded-lg">
              <h3 className="font-bold">Authenticator enrolled</h3>
              <p className="text-sm mt-2">
                MFA is required for administrator access.
              </p>
            </div>
          )}

          {enabled === false && !qr && (
            <form onSubmit={e => {
              e.preventDefault();
              setup();
            }} className="space-y-4">
              <p className="text-amber-700 font-medium">
                Status: Not enrolled
              </p>

              <label htmlFor="mfa-password" className="block">
                Confirm your administrator password
              </label>

              <input id="mfa-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border rounded-lg p-3"
                required
              />

              <button disabled={busy || !password}
                className="bg-[#800020] text-white px-6 py-3 rounded-lg disabled:opacity-50">
                {busy ? "Preparing..." : "Set Up Authenticator"}
              </button>
            </form>
          )}

          {enabled === false && qr && (
            <form onSubmit={e => {
              e.preventDefault();
              confirm();
            }} className="space-y-5">

              <h3 className="font-bold">Scan this QR code</h3>

              <p className="text-slate-600">
                Use Google Authenticator or Microsoft Authenticator.
                Enrollment expires after 10 minutes.
              </p>

              <img src={qr} alt="Authenticator setup QR code"
                className="border rounded-lg w-60 h-60" />

              <details>
                <summary className="cursor-pointer">
                  Enter setup key manually
                </summary>
                <p className="font-mono break-all bg-slate-100 p-3 mt-2">
                  {secret}
                </p>
              </details>

              <label htmlFor="mfa-code" className="block">
                Six-digit authenticator code
              </label>

              <input id="mfa-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={e => setCode(e.target.value.replace(/\D/g, ""))}
                className="border rounded-lg p-3 text-xl tracking-widest"
                required
              />

              <div className="flex flex-wrap gap-3">
                <button disabled={busy || code.length !== 6}
                  className="bg-[#800020] text-white px-6 py-3 rounded-lg disabled:opacity-50">
                  {busy ? "Verifying..." : "Verify and Enroll"}
                </button>

                <button type="button" disabled={busy}
                  onClick={() => {
                    setQr("");
                    setSecret("");
                    setCode("");
                    setError("");
                  }}
                  className="border rounded-lg px-5 py-3">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
