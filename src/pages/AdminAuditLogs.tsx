import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, ArrowLeft, RefreshCw } from "lucide-react";
import { communityApi } from "@/lib/communityApi";

interface AuditLog {
  id: number;
  administrator: string | null;
  member: string | null;
  action: string;
  previousStatus: string | null;
  newStatus: string | null;
  createdAt: string;
}

export default function AdminAuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setLogs([]);
    setHasMore(false);

    communityApi<{
      logs: AuditLog[];
      hasMore: boolean;
    }>("/admin/audit-logs?page=" + page)
      .then(data => {
        if (!Array.isArray(data.logs)) {
          throw new Error("Invalid audit log response.");
        }

        if (active) {
          setLogs(data.logs);
          setHasMore(data.hasMore);
        }
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [page, refresh]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-[#800020] text-white p-6">
        <div className="flex items-center gap-3">
          <ClipboardList size={32} />
          <h1 className="text-2xl font-bold">
            Administrative Audit Logs
          </h1>
        </div>
        <p className="mt-2 text-sm">
          DataCoP Governance and Accountability
        </p>
      </header>

      <main className="p-6">
        <div className="flex justify-between items-center mb-6">
          <Link to="/community/admin"
            className="flex gap-2 items-center text-[#800020]">
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

          <button
            onClick={() => setRefresh(n => n + 1)}
            className="flex items-center gap-2 border bg-white rounded-lg px-4 py-2">
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-5">
            Administrative Activity
          </h2>

          {loading && <p>Loading audit records...</p>}

          {error && (
            <p role="alert" className="bg-red-50 text-red-800 p-4 rounded">
              {error}
            </p>
          )}

          {!loading && !error && logs.length === 0 && (
            <div className="text-center py-16">
              <ClipboardList size={48}
                className="mx-auto text-slate-300 mb-4" />
              <h3 className="font-semibold text-lg">
                No administrative activities recorded
              </h3>
              <p className="text-slate-500 mt-2">
                Member status changes will appear here.
              </p>
            </div>
          )}

          {!loading && !error && logs.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100">
                  <tr>
                    {["Date and Time", "Administrator", "Member",
                      "Action", "Previous Status", "New Status"]
                      .map(label => (
                        <th key={label} className="p-3">{label}</th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  {logs.map(log => (
                    <tr key={log.id} className="border-b">
                      <td className="p-3">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                      <td className="p-3">{log.administrator || "Unavailable"}</td>
                      <td className="p-3">{log.member || "Unavailable"}</td>
                      <td className="p-3 font-medium">
                        {log.action.replace(/_/g, " ")}
                      </td>
                      <td className="p-3 capitalize">{log.previousStatus || "-"}</td>
                      <td className="p-3 capitalize">{log.newStatus || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && !error && (
            <div className="flex justify-between items-center mt-6">
              <button disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="border rounded-lg px-4 py-2 disabled:opacity-40">
                Previous
              </button>
              <span>Page {page}</span>
              <button disabled={!hasMore}
                onClick={() => setPage(p => p + 1)}
                className="border rounded-lg px-4 py-2 disabled:opacity-40">
                Next
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
