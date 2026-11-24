import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

const input = "w-full rounded-md border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const values = new FormData(event.currentTarget);
    try {
      setLoading(true);
      await communityApi("/login", {
        method: "POST",
        body: JSON.stringify({ email: values.get("email"), password: values.get("password") }),
      });
      navigate("/community/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log in.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-secondary py-12">
      <div className="container-section">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-md rounded-2xl border bg-card p-8">
          <Link to="/community" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Community
          </Link>
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <LogIn className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
            <p className="mt-2 text-sm text-muted-foreground">Log in to your DataCoP account.</p>
          </div>
          {error && <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
          <form onSubmit={submit} className="space-y-5">
            <div><label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required className={input} /></div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required className={input} /></div>
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </Button>
            <div className="space-y-2 text-center text-sm">
              <Link to="/community/forgot-password" className="block text-primary hover:underline">Forgot password?</Link>
              <Link to="/community/resend-verification" className="block text-muted-foreground hover:underline">Resend verification email</Link>
            </div>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Not yet a member? <Link to="/community/signup" className="font-semibold text-primary">Sign up</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
