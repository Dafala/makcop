import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

export type RecoveryMode = "verify" | "forgot-password" | "reset-password" | "resend-verification";
const headings: Record<RecoveryMode, [string, string]> = {
  "verify": ["Verify your email", "Verify Email"],
  "forgot-password": ["Forgot password", "Send Reset Link"],
  "reset-password": ["Reset password", "Update Password"],
  "resend-verification": ["Resend verification", "Send Verification Email"],
};
const input = "w-full rounded-md border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary";

export default function AccountRecovery({ mode }: { mode: RecoveryMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.hash.substring(1)).get("token");
  const needsEmail = mode === "forgot-password" || mode === "resend-verification";
  const needsPassword = mode === "reset-password" || mode === "resend-verification";
  const needsToken = mode === "verify" || mode === "reset-password";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const form = event.currentTarget;
    const values = new FormData(form);
    const payload: Record<string, string> = {};
    if (needsEmail) payload.email = String(values.get("email") || "");
    if (needsPassword) payload.password = String(values.get("password") || "");
    if (needsToken) {
      if (!token) return setError("This account link is incomplete.");
      payload.token = token;
    }
    if (mode === "reset-password") {
      if (payload.password.length < 15) return setError("Use at least 15 characters.");
      if (payload.password !== values.get("confirm")) return setError("Passwords do not match.");
    }
    try {
      setLoading(true);
      const result = await communityApi("/" + mode, { method: "POST", body: JSON.stringify(payload) });
      setSuccess(result.message);
      form.reset();
      if (needsToken) navigate(location.pathname, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "The request could not be completed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-secondary py-12">
      <div className="container-section">
        <motion.div key={mode} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-md rounded-2xl border bg-card p-8">
          <Link to="/community/login" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Login
          </Link>
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <ShieldCheck className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{headings[mode][0]}</h1>
            <p className="mt-2 text-sm text-muted-foreground">DataCoP Community account</p>
          </div>
          {error && <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
          {success && <p role="status" className="mb-4 rounded-md bg-primary/10 p-3 text-sm text-primary">{success}</p>}
          {!success && <form onSubmit={submit} className="space-y-5">
            {needsEmail && <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required className={input} />
            </div>}
            {needsPassword && <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium">
                {mode === "reset-password" ? "New password" : "Current password"}
              </label>
              <input id="password" name="password" type="password"
                autoComplete={mode === "reset-password" ? "new-password" : "current-password"}
                minLength={mode === "reset-password" ? 15 : undefined} maxLength={128}
                required className={input} />
            </div>}
            {mode === "reset-password" && <div>
              <label htmlFor="confirm" className="mb-2 block text-sm font-medium">Confirm new password</label>
              <input id="confirm" name="confirm" type="password" autoComplete="new-password"
                minLength={15} maxLength={128} required className={input} />
            </div>}
            {needsToken && !token && <p className="text-sm text-destructive">This link is incomplete or invalid.</p>}
            <Button type="submit" size="lg" className="w-full"
              disabled={loading || (needsToken && !token)}>
              {loading ? "Please wait..." : headings[mode][1]}
            </Button>
          </form>}
          <p className="mt-6 text-center text-sm">
            <Link className="font-semibold text-primary" to="/community/login">Return to Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
