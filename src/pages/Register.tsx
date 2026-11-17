import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Register = () => {
  return (
    <div className="bg-background min-h-screen">
      {/* HERO */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />

        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              DATACOP Community
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
              Create Your
              <span className="font-serif italic text-muted-foreground">
                {" "}
                Account
              </span>
            </h1>

            <p className="text-muted-foreground mt-4 max-w-2xl">
              Join the Health Data Analytics Community of Practice to
              participate in discussions, share resources and contribute to
              regional learning on health data use.
            </p>
          </motion.div>
        </div>
      </section>

      {/* REGISTRATION FORM */}
      <section className="pb-16">
        <div className="container-section">
          <div className="max-w-2xl mx-auto bg-card border rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-11 w-11 rounded-full bg-primary/10 flex items-center justify-center">
                <UserPlus className="h-5 w-5 text-primary" />
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Community Registration
                </h2>
                <p className="text-sm text-muted-foreground">
                  Complete the details below to create your account.
                </p>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="organisation">Organisation</Label>
                  <Input
                    id="organisation"
                    type="text"
                    placeholder="Organisation or institution"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    type="text"
                    placeholder="Country"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Professional Role / Area of Work</Label>
                <Input
                  id="role"
                  type="text"
                  placeholder="e.g. Health Informatics, Data Analytics, Public Health"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="mt-1"
                />

                <Label
                  htmlFor="terms"
                  className="text-sm font-normal leading-relaxed"
                >
                  I agree to the DATACOP community terms and understand that
                  resources shared through the platform may be reviewed before
                  publication.
                </Label>
              </div>

              <Button type="submit" size="lg" className="w-full">
                Create Account
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-primary font-medium hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Register;