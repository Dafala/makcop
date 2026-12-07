import MemberAvatar from "@/components/community/MemberAvatar";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Users,
  MessageSquare,
  BookOpen,
  Calendar,
  LogOut,
  Megaphone,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";
import { NotificationBell } from "./CommunityNotifications";
import { AnnouncementFeed } from "./CommunityAnnouncements";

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

  // DataCoP integrated member services
  const features = [
    { icon: MessageSquare, title: "Community Polls", description: "Vote on learning priorities and community activities.", link: "/community/polls" },
    { icon: MessageSquare, title: "Messages", description: "Private professional conversations with other members.", link: "/community/messages" },
    {
      icon: Users,
      title: "Member Directory",
      description: "Connect with health data practitioners.",
      link: "/community/directory",
    },
    {
      icon: MessageSquare,
      title: "Discussions",
      description: "Exchange ideas and professional experiences.",
      link: "/community/discussions",
    },
    {
      icon: BookOpen,
      title: "Resource Sharing",
      description: "Share tools, publications and learning materials.",
      link: "/community/resources",
    },
    {
      icon: Calendar,
      title: "Community Events",
      description: "Explore upcoming webinars and learning sessions.",
      link: "/community/events",
    },
    {
      icon: Megaphone,
      title: "Announcements",
      description: "Read community notices and opportunities.",
      link: "/community/announcements",
    },
    {
      icon: GraduationCap,
      title: "Knowledge Hub",
      description: "Explore training videos and learning materials.",
      link: "/knowledge-hub",
    },
  ];

  return (
    <div className="bg-secondary min-h-screen">

      <section className="bg-primary text-primary-foreground py-12">
        <div className="container-section">

          <div className="flex flex-wrap items-start justify-between gap-4">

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

            <div className="ml-auto flex flex-wrap items-center justify-end gap-3">
              <NotificationBell compact />
              <Link
                data-datacop-profile-header="true"
                to="/community/profile"
                aria-label="My Profile"
                title="My Profile"
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-primary-foreground/30 px-1.5 pr-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <MemberAvatar src="/api/community/profile-photo/me" className="h-8 w-8 shrink-0" />
                <span className="hidden sm:inline">My Profile</span>
              </Link>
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
        </div>
      </section>

      <section className="container-section py-10">

        {error && (
          <p className="text-destructive mb-4">{error}</p>
        )}



        <h2 className="text-xl font-bold mb-6">
          Community Services
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl border p-6 flex flex-col items-start gap-1"
            >
              <feature.icon className="h-8 w-8 text-primary mb-4" />

              <h3 className="font-bold mb-2">
                {feature.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                {feature.description}
              </p>

              {feature.link ? (
                <Button variant="outline" className="mt-auto" asChild>
                  <Link to={feature.link}>Explore</Link>
                </Button>
              ) : (
                <Button variant="outline" className="mt-auto" disabled>
                  Coming Soon
                </Button>
              )}

            </div>
          ))}

        </div>

        <div className="mt-8">
          <AnnouncementFeed compact />
        </div>
      </section>
    </div>
  );
};

export default MemberDashboard;