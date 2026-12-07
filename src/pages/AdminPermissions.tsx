import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft, Users, Lock } from "lucide-react";
import { communityApi } from "@/lib/communityApi";

export default function AdminPermissions() {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    communityApi<{ role: string }>("/me")
      .then(user => {
        if (!active) return;

        if (user.role !== "admin") {
          throw new Error("Administrator access required.");
        }

        setAuthorized(true);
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
    return <div className="p-12 text-center">Loading permissions...</div>;
  }

  if (!authorized) {
    return (
      <div className="p-12 text-center">
        <Lock className="mx-auto mb-4 text-red-800" />
        <h2 className="text-xl font-bold">Access unavailable</h2>
        <p className="my-4">{error}</p>
        <Link to="/community/admin/login" className="text-red-800 underline">
          Administrator Login
        </Link>
      </div>
    );
  }

  const roles = [
    {
      name: "Administrator",
      description: "Administrative access to community management.",
      permissions: [
        "Administrator dashboard",
        "Member management",
        "Account suspension and reactivation",
        "Administrative audit logs"
      ]
    },
    {
      name: "Moderator",
      description: "Community moderation role.",
      permissions: [
        "Member dashboard",
        "Discussion moderation - planned"
      ]
    },
    {
      name: "Member",
      description: "Standard community membership.",
      permissions: [
        "Member dashboard",
        "Community participation - planned",
        "Resource sharing - planned"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-[#800020] text-white p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck size={32} />
          <h1 className="text-2xl font-bold">
            Roles and Permissions
          </h1>
        </div>
        <p className="mt-2 text-sm">
          DataCoP Access Control and Governance
        </p>
      </header>

      <main className="p-6 md:p-8">
        <Link to="/community/admin"
          className="flex items-center gap-2 text-[#800020] mb-6">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map(role => (
            <div key={role.name}
              className="bg-white border rounded-xl shadow-sm p-6">

              <ShieldCheck className="text-[#800020] mb-4" size={30} />

              <h2 className="text-xl font-bold">{role.name}</h2>

              <p className="text-sm text-slate-500 my-3">
                {role.description}
              </p>

              <div className="border-t pt-4 space-y-3">
                {role.permissions.map(permission => (
                  <p key={permission} className="text-sm">
                    {permission}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border rounded-xl p-6 mt-8">
          <h2 className="text-lg font-bold mb-3">
            Role Management
          </h2>

          <p className="text-slate-500 mb-4">
            Role assignments will be enabled after additional
            administrator security controls are implemented.
          </p>

          <Link to="/community/admin/members"
            className="inline-flex items-center gap-2 bg-[#800020] text-white px-5 py-3 rounded-lg">
            <Users size={18} />
            View Member Roles
          </Link>
        </div>
      </main>
    </div>
  );
}
