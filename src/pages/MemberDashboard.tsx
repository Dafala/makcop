import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, MessageCircle, BookOpen, CalendarDays, UserCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { communityApi } from "@/lib/communityApi";

type Member = {
  id: number;
  fullName: string;
  email: string;
  country: string;
  organisation: string;
  jobTitle: string;
  interest: string;
  role: string;
};
export default function MemberDashboard() {
  const navigate = useNavigate();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let mounted = true;
    communityApi<Member>("/me")
      .then(data => { if (mounted) setMember(data); })
      .catch(err => { if (mounted) setError(err instanceof Error ? err.message : "Please log in again."); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  async function logout() {
    setError("");
    try {
      await communityApi("/logout", { method: "POST" });
      navigate("/community/login", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Logout failed.");
    }
  }
  if (loading) return <div className="container-section py-16 text-center text-muted-foreground">Loading your dashboard...</div>;
  if (!member) return (
    <div className="container-section py-16 text-center">
      <p className="mb-4 text-muted-foreground">{error || "Authentication required."}</p>
      <Button asChild><Link to="/community/login">Log In</Link></Button>
    </div>
  );
  const services = [
    { title: "Member directory", detail: "Connect with other health data practitioners.", icon: Users },
    { title: "Discussions", detail: "Exchange practical experiences and ideas.", icon: MessageCircle },
    { title: "Resource sharing", detail: "Submit tools and learning materials for review.", icon: BookOpen },
    { title: "Community events", detail: "Find webinars and learning sessions.", icon: CalendarDays, link: "/events" },
  ];
  return (
    <div className="min-h-screen bg-secondary">
      <section className="bg-primary py-12 text-primary-foreground">
        <div className="container-section flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-gold">DataCoP member dashboard</p>
            <h1 className="mt-3 text-2xl font-bold md:text-3xl">Welcome, {member.fullName}</h1>
            <p className="mt-2 text-sm text-primary-foreground/80">Your space for learning and collaboration.</p>
          </div>
          <Button type="button" variant="outline" onClick={logout}
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
            <LogOut className="mr-2 h-4 w-4" /> Log Out
          </Button>
        </div>
      </section>
      <section className="container-section py-10">
        {error && <p role="alert" className="mb-5 rounded bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-xl border bg-card p-6">
          <div className="mb-5 flex items-center gap-4">
            <UserCircle className="h-12 w-12 text-primary" />
            <div><h2 className="text-lg font-bold text-foreground">My profile</h2>
              <p className="text-sm text-muted-foreground">{member.email}</p></div>
          </div>
          <div className="grid gap-3 text-sm text-foreground md:grid-cols-2">
            <p><strong>Organisation:</strong> {member.organisation}</p>
            <p><strong>Country:</strong> {member.country}</p>
            <p><strong>Professional role:</strong> {member.jobTitle}</p>
            <p><strong>Area of interest:</strong> {member.interest}</p>
          </div>
        </motion.div>
        <h2 className="mb-6 text-xl font-bold text-foreground">Community services</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map(service => (
            <div key={service.title} className="rounded-xl border bg-card p-6">
              <service.icon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-bold text-foreground">{service.title}</h3>
              <p className="mb-5 text-sm text-muted-foreground">{service.detail}</p>
              {service.link ? <Button variant="outline" asChild><Link to={service.link}>Explore</Link></Button>
                : <Button variant="outline" disabled>Coming Soon</Button>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
