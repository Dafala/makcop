import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Users,
  MessageSquare,
  BookOpen,
  Calendar,
  UserCircle,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

interface Member {
  id: number;
  fullName: string;
  email: string;
  country: string;
  organisation: string;
  jobTitle: string;
  interest: string;
  role: string;
}

const MemberDashboard = () => {
  const navigate = useNavigate();

  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    communityApi<Member>("/me")
      .then(setMember)
      .catch(() => {
        setError("Unable to load your account. Please log in again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    try {
      await communityApi("/logout", {
        method: "POST",
      });

      navigate("/community/login", { replace: true });
    } catch {
      setError("Unable to log out. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="container-section py-16 text-center">
        Loading your dashboard...
      </div>
    );
  }

  if (!member) {
    return (
      <div className="container-section py-16 text-center">
        <p className="text-muted-foreground mb-4">{error}</p>

        <Button asChild>
          <Link to="/community/login">Log In</Link>
        </Button>
      </div>
    );
  }

  const features = [
    {
      icon: Users,
      title: "Member Directory",
      description: "Connect with health data practitioners.",
    },
    {
      icon: MessageSquare,
      title: "Discussions",
      description: "Exchange ideas and professional experiences.",
    },
    {
      icon: BookOpen,
      title: "Resource Sharing",
      description: "Share tools, publications and learning materials.",
    },
    {
      icon: Calendar,
      title: "Community Events",
      description: "Explore upcoming webinars and learning sessions.",
      link: "/events",
    },
  ];

  return (
    <div className="bg-secondary min-h-screen">

      <section className="bg-primary text-primary-foreground py-12">
        <div className="container-section">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-sm text-gold uppercase tracking-widest">
                DataCoP Member Dashboard
              </p>

              <h1 className="text-2xl md:text-3xl font-bold mt-3">
                Welcome, {member.fullName}
              </h1>

              <p className="mt-2 text-primary-foreground/80">
                Your space for learning, collaboration and professional exchange.
              </p>
            </div>

            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Log Out
            </Button>

          </div>
        </div>
      </section>

      <section className="container-section py-10">

        {error && (
          <p className="text-destructive mb-4">{error}</p>
        )}

        <div className="bg-card border rounded-xl p-6 mb-8">

          <div className="flex items-center gap-4 mb-5">
            <UserCircle className="h-12 w-12 text-primary" />

            <div>
              <h2 className="font-bold text-lg">
                My Profile
              </h2>

              <p className="text-sm text-muted-foreground">
                {member.email}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-sm">

            <p><strong>Organisation:</strong> {member.organisation}</p>
            <p><strong>Country:</strong> {member.country}</p>
            <p><strong>Professional Role:</strong> {member.jobTitle}</p>
            <p><strong>Area of Interest:</strong> {member.interest}</p>

          </div>

        </div>

        <h2 className="text-xl font-bold mb-6">
          Community Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl border p-6"
            >
              <feature.icon className="h-8 w-8 text-primary mb-4" />

              <h3 className="font-bold mb-2">
                {feature.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                {feature.description}
              </p>

              {feature.link ? (
                <Button variant="outline" asChild>
                  <Link to={feature.link}>Explore</Link>
                </Button>
              ) : (
                <Button variant="outline" disabled>
                  Coming Soon
                </Button>
              )}

            </div>
          ))}

        </div>

      </section>
    </div>
  );
};

export default MemberDashboard;