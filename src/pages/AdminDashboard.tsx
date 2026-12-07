import { NavLink as OverviewNavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { communityApi } from "@/lib/communityApi";
import {
  ShieldCheck, Users, UserCheck, Clock,
  UserX, LayoutDashboard, Settings,
  MessageSquare, FolderOpen, Megaphone,
  BarChart3, ClipboardList
} from "lucide-react";

interface Overview {
  administrator: {
    id: number;
    fullName: string;
    role: string;
  };
  statistics: {
    totalMembers: number;
    activeMembers: number;
    pendingMembers: number;
    suspendedMembers: number;
  };
  recentMembers: {
    id: number;
    fullName: string;
    country: string;
    organisation: string;
    role: string;
    status: string;
    createdAt: string;
  }[];
}

export default function AdminDashboard() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    communityApi<Overview>("/admin/overview")
      .then(result => {
        if (!result?.statistics ||
            result.administrator?.role !== "admin") {
          throw new Error("Invalid administrator response.");
        }
        if (active) setData(result);
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  if (loading) {
    return <div className="p-12 text-center">
      Loading administration portal...
    </div>;
  }

  if (error || !data) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center">
        <ShieldCheck className="mx-auto mb-4 h-12 w-12 text-red-700" />
        <h1 className="text-2xl font-bold">Access unavailable</h1>
        <p className="my-4">{error || "Unable to load dashboard."}</p>
        <Link to="/community/admin/login" className="text-red-800 underline">
          Return to login
        </Link>
      </div>
    );
  }

  const stats = [
    { label: "Total Members", value: data.statistics.totalMembers, icon: Users },
    { label: "Active Members", value: data.statistics.activeMembers, icon: UserCheck },
    { label: "Pending Accounts", value: data.statistics.pendingMembers, icon: Clock },
    { label: "Suspended Accounts", value: data.statistics.suspendedMembers, icon: UserX }
  ];

  const navigation = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Members", icon: Users },
    { label: "Permissions", icon: ShieldCheck },
    { label: "Discussions", icon: MessageSquare },
    { label: "Content Reports", icon: MessageSquare },
    { label: "Message Reports", icon: MessageSquare },
    { label: "Resources", icon: FolderOpen },
    { label: "Announcements", icon: Megaphone },
    { label: "Analytics", icon: BarChart3 },
    { label: "Events", icon: BarChart3 },
    { label: "Polls", icon: BarChart3 },
    { label: "Audit Logs", icon: ClipboardList },
    { label: "Security", icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="bg-[#800020] text-white px-6 py-6">
        <div className="flex items-center gap-4">
          <ShieldCheck size={36} />
          <div>
            <h1 className="text-2xl font-bold">
              DataCoP Administration
            </h1>
            <p className="text-sm opacity-90">
              Community Management Portal
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row">

        <aside className="w-full md:w-64 bg-white border-r p-4">
          <p className="text-xs font-bold text-slate-500 mb-4">
            ADMINISTRATION
          </p>

          {navigation.map((item) => (
  <OverviewNavLink
    key={item.label}
    end
    to={item.label === "Overview"
      ? "/community/admin"
      : "/community/admin/" +
        (item.label === "Content Reports"
          ? "discussion-reports"
          : item.label.toLowerCase().replace(/ /g, "-"))}
    className={({ isActive }) =>
      "flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm transition-colors " +
      (isActive
        ? "bg-black/10 font-semibold"
        : "hover:bg-black/10")
    }
  >
    <item.icon className="h-5 w-5" />
    <span>{item.label}</span>
  </OverviewNavLink>
))}

          <Link
            to="/community/dashboard"
            className="block mt-6 text-sm text-[#800020]"
          >
            Return to member dashboard
          </Link>
          <button
            type="button"
            onClick={async () => {
              try {
                await communityApi("/logout", { method: "POST" });
                window.location.replace("/community/admin/login");
              } catch {
                alert("Logout failed. Please try again.");
              }
            }}
            className="w-full mt-6 p-3 rounded-lg bg-red-50 text-red-800 hover:bg-red-100 text-sm font-semibold"
          >
            Sign Out
          </button>
        </aside>

        <main className="flex-1 min-w-0 p-6 md:p-8">

          <h2 className="text-2xl font-bold text-slate-800">
            Welcome, {data.administrator.fullName}
          </h2>

          <p className="text-slate-500 mb-8">
            Monitor and manage the DataCoP community.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {stats.map(item => (
              <div
                key={item.label}
                className="bg-white border rounded-xl shadow-sm p-5"
              >
                <item.icon className="text-[#800020] mb-3" size={24} />
                <p className="text-3xl font-bold">
                  {Number(item.value).toLocaleString()}
                </p>
                <p className="text-sm text-slate-500">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white border rounded-xl mt-8 p-6 shadow-sm">
            <h3 className="text-xl font-semibold mb-5">
              Recent Registrations
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50">
                  <tr>
                    {["Name", "Organisation", "Country", "Role", "Status"].map(label => (
                      <th key={label} className="p-3">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.recentMembers.map(member => (
                    <tr key={member.id} className="border-b">
                      <td className="p-3 font-medium">{member.fullName}</td>
                      <td className="p-3">{member.organisation}</td>
                      <td className="p-3">{member.country}</td>
                      <td className="p-3 capitalize">{member.role}</td>
                      <td className="p-3">
                        <span className={`px-3 py-1 rounded-full text-xs capitalize
                          ${member.status === "active"
                            ? "bg-green-100 text-green-800"
                            : member.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"}`}>
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {!data.recentMembers.length && (
              <p className="text-slate-500 py-6 text-center">
                No registered members yet.
              </p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
