import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

const input = "w-full rounded-md border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary";
const interests = [
  "Health Data Analytics", "Health Informatics", "Digital Health",
  "Health Information Systems", "Monitoring and Evaluation",
  "Data Science and AI", "Public Health", "Research and Academia",
  "Health Policy and Planning", "Other",
];

export default function SignUp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const form = event.currentTarget;
    const values = new FormData(form);
    const password = String(values.get("password") || "");
    const confirm = String(values.get("confirm") || "");
    if (password !== confirm) return setError("Passwords do not match.");
    if (password.length < 15) return setError("Use at least 15 characters for your password.");
    try {
      setLoading(true);
      const result = await communityApi("/signup", {
        method: "POST",
        body: JSON.stringify({
          fullName: values.get("fullName"),
          email: values.get("email"),
          country: values.get("country"),
          organisation: values.get("organisation"),
          jobTitle: values.get("jobTitle"),
          interest: values.get("interest"),
          password,
          privacyConsent: values.get("privacyConsent") === "yes",
        }),
      });
      setSuccess(result.message);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit registration.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-secondary py-12">
      <div className="container-section">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl rounded-2xl border bg-card p-6 md:p-10">
          <Link to="/community" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Community
          </Link>
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">Join the DataCoP Community</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Connect with health data professionals across Africa.
            </p>
          </div>
          {error && <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
          {success && <p role="status" className="mb-4 rounded-md bg-primary/10 p-3 text-sm text-primary">{success}</p>}
          <form onSubmit={submit} className="space-y-5">
            <div><label htmlFor="fullName" className="mb-2 block text-sm font-medium">Full name</label>
              <input id="fullName" name="fullName" autoComplete="name" maxLength={150} required className={input} /></div>
            <div><label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required className={input} /></div>
            <div className="grid gap-4 md:grid-cols-2">
              <div><label htmlFor="country" className="mb-2 block text-sm font-medium">Country</label>
                <input id="country" name="country" maxLength={100} required className={input} /></div>
              <div><label htmlFor="organisation" className="mb-2 block text-sm font-medium">Organisation / institution</label>
                <input id="organisation" name="organisation" autoComplete="organization" maxLength={255} required className={input} /></div>
            </div>
            <div><label htmlFor="jobTitle" className="mb-2 block text-sm font-medium">Professional role</label>
              <input id="jobTitle" name="jobTitle" maxLength={150} required className={input} /></div>
            <div><label htmlFor="interest" className="mb-2 block text-sm font-medium">Primary area of interest</label>
              <select id="interest" name="interest" defaultValue="" required className={input}>
                <option value="" disabled>Select an area</option>
                {interests.map(value => <option key={value} value={value}>{value}</option>)}
              </select></div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
              <input id="password" name="password" type="password" autoComplete="new-password"
                minLength={15} maxLength={128} required className={input} />
              <p className="mt-1 text-xs text-muted-foreground">At least 15 characters.</p></div>
            <div><label htmlFor="confirm" className="mb-2 block text-sm font-medium">Confirm password</label>
              <input id="confirm" name="confirm" type="password" autoComplete="new-password"
                minLength={15} maxLength={128} required className={input} /></div>
            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input type="checkbox" name="privacyConsent" value="yes" required className="mt-1" />
              <span>I consent to the processing of my submitted details for DataCoP membership and account administration, as described in the applicable privacy notice.</span>
            </label>
            <Button type="submit" size="lg" disabled={loading} className="w-full">
              {loading ? "Submitting..." : "Create Account"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already a member? <Link to="/community/login" className="font-semibold text-primary">Log in</Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
