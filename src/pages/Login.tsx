import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const data = new FormData(e.currentTarget);

    try {
      await communityApi("/login", {
        method: "POST",
        body: JSON.stringify({
          email: data.get("email"),
          password: data.get("password"),
        }),
      });

      navigate("/community/dashboard", { replace: true });

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-secondary min-h-screen py-12">
      <div className="container-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto bg-card border rounded-2xl p-8"
        >
          <Link
            to="/community"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Community
          </Link>

          <div className="text-center mb-8">

            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <LogIn className="h-7 w-7 text-primary" />
            </div>

            <h1 className="text-2xl font-bold text-foreground">
              Welcome Back
            </h1>

            <p className="text-sm text-muted-foreground mt-2">
              Log in to the DataCoP Community.
            </p>

          </div>

          {error && (
            <div role="alert" className="mb-4 text-sm text-destructive bg-destructive/10 p-3 rounded-md">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="w-full border rounded-md bg-background px-4 py-3 text-sm"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="w-full border rounded-md bg-background px-4 py-3 text-sm"
                required
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Logging In..." : "Log In"}
            </Button>
            <div className="text-center space-y-3 text-sm">

             <Link
             to="/community/forgot-password"
            className="block text-primary hover:underline"
             >
             Forgot your password?
           </Link>

            <Link
             to="/community/resend-verification"
            className="block text-muted-foreground hover:underline"
            >
            Resend verification email
            </Link>

</div>

          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Not yet a member?{" "}
            <Link to="/community/signup" className="text-primary font-semibold">
              Sign Up
            </Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
};

export default Login;