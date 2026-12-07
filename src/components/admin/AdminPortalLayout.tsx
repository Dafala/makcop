import { useEffect, useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard, Users, KeyRound,
  MessageSquare, BookOpen, Megaphone,
  BarChart3, ClipboardList, ShieldCheck,
  LogOut, Menu, X, Flag, UserCircle,
  ExternalLink
} from "lucide-react";

const base = "/community/admin";

const navigation = [
  { label: "Overview", path: base, icon: LayoutDashboard },
  { label: "Members", path: base + "/members", icon: Users },
  { label: "Permissions", path: base + "/permissions", icon: KeyRound },
  { label: "Discussions", path: base + "/discussions", icon: MessageSquare },
  { label: "Content Reports", path: base + "/discussion-reports", icon: Flag },
  { label: "Events", path: base + "/events", icon: BarChart3 },
  { label: "Polls", path: base + "/polls", icon: BarChart3 },
  { label: "Message Reports", path: base + "/message-reports", icon: Flag },
  { label: "Resources", path: base + "/resources", icon: BookOpen },
  { label: "Announcements", path: base + "/announcements", icon: Megaphone },
  { label: "Analytics", path: base + "/analytics", icon: BarChart3 },
  { label: "Audit Logs", path: base + "/audit-logs", icon: ClipboardList },
  { label: "Security", path: base + "/security", icon: ShieldCheck }
,
    { label: "Event Attendance", path: base + "/event-attendance", icon: Users }
,
    { label: "Event Reports & Learning", path: base + "/learning", icon: Users }
,
    { label: "Community Growth", path: base + "/growth", icon: Users }
,
    { label: "Research & Knowledge", path: base + "/research-centre", icon: Users }
,
    { label: "Communication & Operations", path: base + "/operations", icon: Users }
,
    { label: "Privacy & Data Protection", path: base + "/privacy-centre", icon: Users }
];

export default function AdminPortalLayout({
  paths
}: {
  paths: string[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function verifyAdmin() {
      try {
        const response = await fetch(
          "/api/community/admin/overview",
          {
            credentials: "include",
            cache: "no-store",
            signal: controller.signal
          }
        );

        if (controller.signal.aborted) return;

        if (response.status === 401) {
          window.location.replace(
            "/community/admin/login"
          );
          return;
        }

        if (!response.ok) {
          throw new Error(
            "Administrator access could not be verified."
          );
        }

        setAuthorized(true);

      } catch (err) {
        if (!controller.signal.aborted) {
          setError((err as Error).message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    verifyAdmin();

    return () => controller.abort();
  }, []);

  async function logout() {
    setBusy(true);
    setLogoutError("");

    try {
      const response = await fetch(
        "/api/community/logout",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({})
        }
      );

      if (!response.ok && response.status !== 401) {
        throw new Error("Sign out failed. Please try again.");
      }

      window.location.replace(
        "/community/admin/login"
      );

    } catch (err) {
      setLogoutError((err as Error).message);
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Verifying administrator access...
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
        <ShieldCheck size={40} />
        <h1 className="text-2xl font-bold">
          Administrator Access Required
        </h1>
        <p role="alert">{error}</p>
        <Link
          to="/community/admin/login"
          className="font-semibold text-primary"
        >
          Return to Administrator Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 bg-[#701E32] px-4 text-white shadow-md">

        <div className="flex items-center gap-3">

          <button
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(v => !v)}
            className="rounded-md p-2 hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>

          <ShieldCheck size={27} />

          <div>
            <h1 className="font-bold">
              DataCoP Administration
            </h1>

            <p className="hidden text-xs opacity-80 sm:block">
              Health Data Analysts Community of Practice
            </p>
          </div>

        </div>

        <div className="flex items-center gap-3">
          <UserCircle size={25} />

          <span className="hidden text-sm sm:block">
            Administrator
          </span>
        </div>

      </header>

      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`fixed bottom-0 left-0 top-16 z-50 flex w-64 flex-col border-r bg-white transition-transform lg:translate-x-0 ${
        mobileOpen
          ? "translate-x-0"
          : "-translate-x-full"
      }`}>

        <div className="border-b px-5 py-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Administration
          </p>
        </div>

        <nav
          aria-label="Administrator navigation"
          className="flex-1 space-y-1 overflow-y-auto p-3"
        >

          {navigation
            .filter(item =>
              item.path === base ||
              paths.includes(item.path)
            )
            .map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#701E32] text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                <item.icon size={19} />
                {item.label}
              </NavLink>
            ))}

        </nav>

        <div className="space-y-3 border-t p-4">

          <Link
            to="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            <ExternalLink size={17} />
            View Public Website
          </Link>

          <button
            disabled={busy}
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
          >
            <LogOut size={19} />
            {busy ? "Signing out..." : "Sign Out"}
          </button>

          {logoutError && (
            <p role="alert" className="text-xs text-red-700">
              {logoutError}
            </p>
          )}

          <p className="text-center text-xs text-slate-400">
            DataCoP | Makerere University
          </p>

        </div>

      </aside>

      <main className="min-w-0 lg:ml-64">
        <Outlet />
      </main>

    </div>
  );
}
