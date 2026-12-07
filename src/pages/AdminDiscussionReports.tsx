import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Flag, ShieldCheck } from "lucide-react";

const API = "/api/community/admin/discussion-reports";

type Report = {
  id: string | number;
  topicId: string | number;
  topicTitle: string;
  replyId: string | number | null;
  reporterId: string | number;
  reason: string;
  details: string;
  status: string;
  createdAt: string;
  reviewedBy: string | null;
  reviewedAt: string | null;
};

const reasons: Record<string, string> = {
  privacy: "Confidential patient information",
  misinformation: "Health misinformation",
  research_ethics: "Research ethics violation",
  harassment: "Harassment or inappropriate conduct",
  spam: "Spam",
  other: "Other concerns"
};

export default function AdminDiscussionReports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [status, setStatus] = useState("pending");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setReports([]);

    const params = new URLSearchParams({
      status,
      page: String(page)
    });

    fetch(`${API}?${params}`, {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message);
        }
        return data;
      })
      .then(data => {
        setReports(data.reports);
        setHasMore(data.hasMore);
        setLoading(false);
      })
      .catch(error => {
        if (error.name !== "AbortError") {
          setError(error.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [status, page, revision]);

  async function review(id: string | number, decision: string) {
    if (!window.confirm(`Mark this report as ${decision}?`)) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: decision })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setMessage(data.message);
      setRevision(value => value + 1);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const button =
    "rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-muted disabled:opacity-50";

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-card p-6">
        <Link
          to="/community/admin/discussions"
          className="flex items-center gap-2 text-sm text-primary"
        >
          <ArrowLeft size={16} /> Discussion Management
        </Link>

        <h1 className="mt-4 flex items-center gap-3 text-3xl font-bold">
          <ShieldCheck /> Content Reports Centre
        </h1>

        <p className="mt-2 text-muted-foreground">
          Review community reports, protect confidentiality
          and promote responsible professional engagement.
        </p>
      </header>

      <main className="mx-auto max-w-7xl space-y-5 p-6">
        <div className="flex flex-wrap gap-3">
          {["pending", "resolved", "dismissed", ""].map(item => (
            <button
              key={item}
              onClick={() => {
                setStatus(item);
                setPage(1);
              }}
              className={`rounded-lg px-4 py-2 font-medium ${
                status === item
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card"
              }`}
            >
              {item
                ? item.charAt(0).toUpperCase() + item.slice(1)
                : "All Reports"}
            </button>
          ))}
        </div>

        {error && <p role="alert" className="text-red-600">{error}</p>}
        {message && <p role="status">{message}</p>}

        {loading ? (
          <div className="rounded-xl border bg-card p-8 text-center">
            Loading reports...
          </div>
        ) : reports.length === 0 && !error ? (
          <div className="rounded-xl border bg-card p-10 text-center">
            <Flag className="mx-auto mb-4 text-muted-foreground" size={36} />
            <h2 className="text-xl font-bold">No reports found</h2>
            <p className="mt-2 text-muted-foreground">
              Reports matching this status will appear here.
            </p>
          </div>
        ) : (
          reports.map(report => (
            <article
              key={report.id}
              className="rounded-xl border bg-card p-6"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <h2 className="text-lg font-bold">
                  {reasons[report.reason] || report.reason}
                </h2>
                <span className="text-sm font-semibold uppercase">
                  {report.status}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <p><strong>Discussion:</strong> {report.topicTitle}</p>
                <p><strong>Topic ID:</strong> {report.topicId}</p>
                <p><strong>Reply ID:</strong> {report.replyId ?? "Entire discussion"}</p>
                <p><strong>Reporter ID:</strong> {report.reporterId}</p>
                <p><strong>Submitted:</strong> {new Date(report.createdAt).toLocaleString()}</p>
              </div>

              <p className="mt-4 whitespace-pre-wrap break-words rounded-lg bg-muted p-4">
                {report.details || "No additional information provided."}
              </p>

              {report.reviewedAt && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Reviewed by administrator #{report.reviewedBy}
                  {" · "}
                  {new Date(report.reviewedAt).toLocaleString()}
                </p>
              )}

              {report.status === "pending" && (
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/community/admin/discussions"
                    className={button}
                  >
                    Investigate Content
                  </Link>

                  <button
                    disabled={busy}
                    className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                    onClick={() => review(report.id, "resolved")}
                  >
                    Resolve Report
                  </button>

                  <button
                    disabled={busy}
                    className={button}
                    onClick={() => review(report.id, "dismissed")}
                  >
                    Dismiss Report
                  </button>
                </div>
              )}
            </article>
          ))
        )}

        <div className="flex items-center justify-between">
          <button
            className={button}
            disabled={page === 1 || loading}
            onClick={() => setPage(value => value - 1)}
          >
            Previous
          </button>

          <span>Page {page}</span>

          <button
            className={button}
            disabled={!hasMore || loading}
            onClick={() => setPage(value => value + 1)}
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
