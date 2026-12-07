import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, ArrowLeft } from "lucide-react";
import { communityApi } from "@/lib/communityApi";

interface Member {
  id: number;
  fullName: string;
  email: string;
  country: string;
  organisation: string;
  jobTitle: string;
  role: string;
  status: string;
  emailVerifiedAt: string | null;
}

interface MemberResponse {
  members: Member[];
  page: number;
  hasMore: boolean;
  total: number;
}

export default function AdminMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [total, setTotal] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const [actionId, setActionId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [actionError, setActionError] = useState("");

  async function changeStatus(member: Member) {
    const status = member.status === "active"
      ? "suspended" : "active";

    const action = status === "suspended"
      ? "Suspend" : "Reactivate";

    if (!window.confirm(action + " account for " + member.fullName + "?")) {
      return;
    }

    setActionId(member.id);
    setNotice("");
    setActionError("");

    try {
      const result = await communityApi<{ message: string }>(
        "/admin/members/" + member.id + "/status",
        {
          method: "PATCH",
          body: JSON.stringify({ status })
        }
      );

      setNotice(result.message);
      setRefresh(n => n + 1);

    } catch (err) {
      setActionError(err instanceof Error
        ? err.message : "Unable to update account.");
    } finally {
      setActionId(null);
    }
  }

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setMembers([]);
    setHasMore(false);

    communityApi<MemberResponse>("/admin/members?" + new URLSearchParams({page: String(page), search, status}).toString())
      .then(data => {
        if (!active) return;
        if (!Array.isArray(data.members)) {
          throw new Error("Invalid server response.");
        }
        setMembers(data.members);
        setTotal(Number(data.total));
        setHasMore(data.hasMore);
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [page, search, status, refresh]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-[#800020] text-white p-6">
        <div className="flex items-center gap-3">
          <Users size={32} />
          <h1 className="text-2xl font-bold">
            Member Management
          </h1>
        </div>
        <p className="mt-2 text-sm">
          DataCoP Community Administration
        </p>
      </header>

      <main className="p-6">
        <Link to="/community/admin"
          className="flex items-center gap-2 text-[#800020] mb-6">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <form
          onSubmit={e => {
            e.preventDefault();
            setPage(1);
            setSearch(draft.trim());
          }}
          className="flex flex-col md:flex-row gap-3 mb-6"
        >
          <input
            value={draft}
            maxLength={150}
            onChange={e => setDraft(e.target.value)}
            placeholder="Search name, email, country or institution..."
            className="flex-1 border rounded-lg p-3 bg-white"
          />

          <button type="submit"
            className="bg-[#800020] text-white px-6 py-3 rounded-lg">
            Search
          </button>

          <select
            value={status}
            onChange={e => {
              setPage(1);
              setStatus(e.target.value);
            }}
            className="border rounded-lg p-3 bg-white"
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
          </select>

          <button type="button"
            onClick={() => {
              setDraft("");
              setSearch("");
              setStatus("");
              setPage(1);
              setRefresh(n => n + 1);
            }}
            className="border rounded-lg px-5 py-3 bg-white">
            Clear / Refresh
          </button>
        </form>

        {notice && (
          <div role="status" className="bg-green-50 text-green-800 border border-green-200 p-4 rounded-lg mb-5">
            {notice}
          </div>
        )}

        {actionError && (
          <div role="alert" className="bg-red-50 text-red-800 p-4 rounded-lg mb-5">
            {actionError}
          </div>
        )}

        {loading && <p>Loading members...</p>}

        {error && (
          <div className="bg-red-50 text-red-800 p-4 rounded-lg">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="bg-white border rounded-xl shadow-sm p-5">
            <h2 className="text-xl font-bold mb-5">
              Registered Members ({total.toLocaleString()})
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100">
                  <tr>
                    {["Name", "Email", "Country", "Organisation",
                      "Job Title", "Role", "Status", "Verified", "Actions"]
                      .map(label => (
                        <th key={label} className="p-3">{label}</th>
                      ))}
                  </tr>
                </thead>

                <tbody>
                  {members.map(member => (
                    <tr key={member.id}
                      className="border-b hover:bg-slate-50">
                      <td className="p-3 font-medium">{member.fullName}</td>
                      <td className="p-3">{member.email}</td>
                      <td className="p-3">{member.country}</td>
                      <td className="p-3">{member.organisation}</td>
                      <td className="p-3">{member.jobTitle}</td>
                      <td className="p-3 capitalize">{member.role}</td>
                      <td className="p-3">
                        <span className={`px-3 py-1 rounded-full capitalize
                          ${member.status === "active"
                            ? "bg-green-100 text-green-800"
                            : member.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="p-3">
                        {member.emailVerifiedAt ? "Yes" : "No"}
                      </td>

                      <td className="p-3">
                        {member.role === "member" &&
                         member.emailVerifiedAt &&
                         ["active", "suspended"].includes(member.status) ? (
                          <button
                            type="button"
                            disabled={actionId !== null}
                            onClick={() => changeStatus(member)}
                            className={
                              "px-3 py-2 rounded-lg text-xs font-semibold disabled:opacity-50 " +
                              (member.status === "active"
                                ? "bg-red-100 text-red-800 hover:bg-red-200"
                                : "bg-green-100 text-green-800 hover:bg-green-200")
                            }
                          >
                            {actionId === member.id
                              ? "Processing..."
                              : member.status === "active"
                              ? "Suspend"
                              : "Reactivate"}
                          </button>
                        ) : (
                          <span className="text-xs text-slate-500">
                            {member.role !== "member"
                              ? "Protected"
                              : "Awaiting verification"}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {!members.length && (
              <p className="p-6 text-center text-slate-500">
                No members found.
              </p>
            )}

            <div className="flex justify-between items-center mt-6">
              <button disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="border px-4 py-2 rounded-lg disabled:opacity-40">
                Previous
              </button>

              <span>Page {page}</span>

              <button disabled={!hasMore}
                onClick={() => setPage(p => p + 1)}
                className="border px-4 py-2 rounded-lg disabled:opacity-40">
                Next
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
