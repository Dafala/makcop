import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Lock, Eye, EyeOff } from "lucide-react";
import { communityApi } from "@/lib/communityApi";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await communityApi("/login", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim(),
          password
        })
      });

      const user = await communityApi<{ role: string }>("/me");

      if (user.role !== "admin") {
        throw new Error("Administrator access is required.");
      }

      navigate("/community/admin", { replace: true });

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white border rounded-2xl shadow-lg p-8">

        <div className="text-center mb-8">
          <div className="bg-red-50 rounded-full w-20 h-20 mx-auto flex items-center justify-center mb-5">
            <ShieldCheck size={42} className="text-[#800000]" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            DataCoP Administration
          </h1>

          <p className="text-slate-500 mt-2">
            Authorized personnel only
          </p>
        </div>

        {error && (
          <div role="alert" className="bg-red-50 text-red-700 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label htmlFor="admin-email" className="block mb-2 font-medium">
              Email address
            </label>

            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full border rounded-lg p-3"
              placeholder="Administrator email"
              required
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block mb-2 font-medium">
              Password
            </label>

            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border rounded-lg p-3 pr-12"
                required
              />

              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#800000] hover:bg-red-950 text-white rounded-lg p-3 font-semibold disabled:opacity-60"
          >
            {loading ? "Authenticating..." : "Sign in to Administration"}
          </button>

        </form>

        <div className="text-center mt-6 space-y-4">
          <Link
            to="/community/forgot-password"
            className="text-sm text-[#800000] hover:underline"
          >
            Forgot password?
          </Link>

          <p className="text-xs text-slate-500 flex justify-center items-center gap-2">
            <Lock size={14} />
            Secure administrator access
          </p>

          <Link to="/" className="block text-sm text-slate-500">
            Return to DataCoP website
          </Link>
        </div>

      </div>
    </div>
  );
}
