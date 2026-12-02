import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const inputClass =
    "w-full rounded-md border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const password = String(data.get("password"));
    const confirmPassword = String(data.get("confirmPassword"));

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 12) {
      setError("Password must contain at least 12 characters.");
      return;
    }

    try {
      setLoading(true);

      const result = await communityApi<{ message: string }>(
        "/signup",
        {
          method: "POST",
          body: JSON.stringify({
            fullName: data.get("fullName"),
            email: data.get("email"),
            country: data.get("country"),
            organisation: data.get("organisation"),
            jobTitle: data.get("jobTitle"),
            interest: data.get("interest"),
            password,
            privacyConsent: true,
          }),
        }
      );

      setSuccess(result.message);
      form.reset();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed."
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
          className="max-w-2xl mx-auto bg-card border rounded-2xl p-6 md:p-10"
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
              <Users className="h-7 w-7 text-primary" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Join the DataCoP Community
            </h1>

            <p className="text-sm text-muted-foreground mt-3">
              Connect with health data professionals across Africa.
            </p>
          </div>

          {error && (
            <div role="alert" className="mb-4 text-sm text-destructive bg-destructive/10 p-3 rounded-md">
              {error}
            </div>
          )}

          {success && (
            <div role="status" className="mb-4 text-sm bg-primary/10 text-primary p-3 rounded-md">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                autoComplete="name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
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

            <div className="grid md:grid-cols-2 gap-4">

              <div>
                <label htmlFor="country" className="block text-sm font-medium mb-2">
                  Country
                </label>
                <input
                  id="country"
                  name="country"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="organisation" className="block text-sm font-medium mb-2">
                  Organisation / Institution
                </label>
                <input
                  id="organisation"
                  name="organisation"
                  autoComplete="organization"
                  className={inputClass}
                  required
                />
              </div>

            </div>

            <div>
              <label htmlFor="jobTitle" className="block text-sm font-medium mb-2">
                Professional Role
              </label>
              <input
                id="jobTitle"
                name="jobTitle"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="interest" className="block text-sm font-medium mb-2">
                Primary Area of Interest
              </label>

              <select
                id="interest"
                name="interest"
                className={inputClass}
                required
                defaultValue=""
              >
                <option value="" disabled>Select an area</option>
                <option>Health Data Analytics</option>
                <option>Health Informatics</option>
                <option>Digital Health</option>
                <option>Health Information Systems</option>
                <option>Monitoring and Evaluation</option>
                <option>Data Science and AI</option>
                <option>Public Health</option>
                <option>Research and Academia</option>
                <option>Health Policy and Planning</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={12}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                Confirm Password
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

            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input type="checkbox" required />
              <span>
                I consent to the processing of my submitted information
                for DataCoP membership and account administration.
              </span>
            </label>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already a member?{" "}
              <Link
                to="/community/login"
                className="text-primary font-semibold"
              >
                Log In
              </Link>
            </p>

          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default SignUp;