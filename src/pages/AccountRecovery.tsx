import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

type Mode =
  | "verify"
  | "forgot-password"
  | "reset-password"
  | "resend-verification";

const settings = {
  verify: {
    title: "Verify Your Email",
    button: "Verify Email",
  },
  "forgot-password": {
    title: "Forgot Password",
    button: "Send Reset Link",
  },
  "reset-password": {
    title: "Reset Password",
    button: "Update Password",
  },
  "resend-verification": {
    title: "Resend Verification Email",
    button: "Send Verification Email",
  },
};

const AccountRecovery = ({ mode }: { mode: Mode }) => {
  const location = useLocation();

  const token = new URLSearchParams(
    location.hash.slice(1)
  ).get("token");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const needsEmail =
    mode === "forgot-password" ||
    mode === "resend-verification";

  const needsPassword =
    mode === "reset-password" ||
    mode === "resend-verification";

  const needsToken =
    mode === "verify" ||
    mode === "reset-password";

  const inputClass =
    "w-full border rounded-md bg-background px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload: Record<string, string> = {};

    if (needsEmail) {
      payload.email = String(data.get("email"));
    }

    if (needsPassword) {
      payload.password = String(data.get("password"));
    }

    if (needsToken) {
      if (!token) {
        setError("The account link is invalid.");
        return;
      }

      payload.token = token;
    }

    if (mode === "reset-password") {
      if (payload.password.length < 15) {
        setError("Use at least 15 characters.");
        return;
      }

      if (payload.password !== data.get("confirmPassword")) {
        setError("Passwords do not match.");
        return;
      }
    }

    try {
      setLoading(true);

      const result = await communityApi<{ message: string }>(
        `/${mode}`,
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );

      setSuccess(result.message);
      form.reset();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Request unsuccessful."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-secondary min-h-screen py-12">
      <div className="container-section">

        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto bg-card border rounded-2xl p-8"
        >

          <Link
            to="/community/login"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>

          <div className="text-center mb-8">

            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="h-7 w-7 text-primary" />
            </div>

            <h1 className="text-2xl font-bold text-foreground">
              {settings[mode].title}
            </h1>

            <p className="text-sm text-muted-foreground mt-2">
              DataCoP Community Account
            </p>

          </div>

          {error && (
            <div role="alert" className="bg-destructive/10 text-destructive rounded-md p-3 mb-4 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div role="status" className="bg-primary/10 text-primary rounded-md p-3 mb-4 text-sm">
              {success}
            </div>
          )}

          {!success && (
            <form onSubmit={handleSubmit} className="space-y-5">

              {needsEmail && (
                <div>
                  <label htmlFor="email" className="block mb-2 text-sm font-medium">
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={inputClass}
                    required
                  />
                </div>
              )}

              {needsPassword && (
                <div>
                  <label htmlFor="password" className="block mb-2 text-sm font-medium">
                    {mode === "reset-password"
                      ? "New Password"
                      : "Password"}
                  </label>

                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={
                      mode === "reset-password"
                        ? "new-password"
                        : "current-password"
                    }
                    minLength={mode === "reset-password" ? 15 : undefined}
                    maxLength={128}
                    className={inputClass}
                    required
                  />
                </div>
              )}

              {mode === "reset-password" && (
                <div>
                  <label htmlFor="confirmPassword" className="block mb-2 text-sm font-medium">
                    Confirm New Password
                  </label>

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    className={inputClass}
                    required
                  />
                </div>
              )}

              {needsToken && !token && (
                <p className="text-sm text-destructive">
                  This account link is invalid or incomplete.
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={loading || (needsToken && !token)}
              >
                {loading
                  ? "Please wait..."
                  : settings[mode].button}
              </Button>

            </form>
          )}

          <p className="text-center text-sm mt-6">
            <Link
              to="/community/login"
              className="text-primary font-semibold"
            >
              Return to Login
            </Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
};

export default AccountRecovery;