import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, BookOpen, CheckCircle,
  XCircle, Archive, ExternalLink, Search
} from "lucide-react";

const API = "/api/community/admin/resources";

type Resource = {
  id: string | number;
  title: string;
  description: string;
  category: string;
  resourceUrl: string;
  author: string;
  status: string;
  createdAt: string;
  reviewNotes?: string;
  reviewedAt?: string;
};

type Decision = {
  resource: Resource;
  status: string;
};

const categories = [
  "Research and Publications",
  "Health Data Science",
  "Health Information Systems",
  "Training Materials",
  "Artificial Intelligence",
  "Data and Datasets",
  "Guidelines and SOPs",
  "Opportunities"
];

function safeLink(value: string) {
  try {
    const url = new URL(value);

    return url.protocol === "https:" &&
      !url.username && !url.password
      ? url.href : null;
  } catch {
    return null;
  }
}

export default function AdminResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [status, setStatus] = useState("pending");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [revision, setRevision] = useState(0);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setResources([]);
    setHasMore(false);

    const params = new URLSearchParams({
      status,
      category,
      search: query,
      page: String(page)
    });

    fetch(`${API}?${params}`, {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load resources.");
        }

        return data;
      })
      .then(data => {
        if (controller.signal.aborted) return;

        setResources(data.resources);
        setHasMore(data.hasMore);
        setLoading(false);
      })
      .catch(error => {
        if (!controller.signal.aborted) {
          setError(error.message);
          setLoading(false);
        }
      });

    return () => controller.abort();

  }, [status, category, query, page, revision]);

  function beginReview(resource: Resource, nextStatus: string) {
    setDecision({ resource, status: nextStatus });
    setNotes("");
    setError("");
    setNotice("");
  }

  async function review(event: FormEvent) {
    event.preventDefault();

    if (!decision) return;

    if (decision.status === "rejected" && !notes.trim()) {
      setError("Provide a reason for rejecting this resource.");
      return;
    }

    setBusy(true);
    setError("");

    try {
      const response = await fetch(
        `${API}/${decision.resource.id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status: decision.status,
            notes: notes.trim()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Review failed.");
      }

      setNotice(data.message);
      setDecision(null);
      setNotes("");
      setRevision(value => value + 1);

    } catch (error) {
      setError((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const button =
    "rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-muted disabled:opacity-40";

  const statusColors: Record<string, string> = {
    pending: "bg-amber-100 text-amber-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
    archived: "bg-muted text-muted-foreground"
  };

  return (
    <div className="min-h-screen bg-muted/30">

      <header className="border-b bg-card p-6">
        <Link
          to="/community/admin"
          className="flex items-center gap-2 text-sm text-primary"
        >
          <ArrowLeft size={16} />
          Administration Dashboard
        </Link>

        <h1 className="mt-5 flex items-center gap-3 text-3xl font-bold">
          <BookOpen />
          Resource Management
        </h1>

        <p className="mt-2 text-muted-foreground">
          Review, approve and manage professional resources
          contributed by the DataCoP community.
        </p>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 p-6">

        <div className="flex flex-wrap gap-3">
          {[
            "pending", "approved",
            "rejected", "archived", ""
          ].map(item => (
            <button
              key={item}
              disabled={busy}
              onClick={() => {
                setStatus(item);
                setPage(1);
                setDecision(null);
              }}
              className={`rounded-lg px-4 py-3 text-sm font-semibold ${
                status === item
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card"
              }`}
            >
              {item
                ? item.charAt(0).toUpperCase() + item.slice(1)
                : "All Resources"}
            </button>
          ))}
        </div>

        <form
          className="flex flex-wrap gap-3 rounded-xl border bg-card p-4"
          onSubmit={event => {
            event.preventDefault();
            setQuery(search);
            setPage(1);
          }}
        >
          <input
            aria-label="Search resources"
            placeholder="Search resources..."
            value={search}
            onChange={event => setSearch(event.target.value)}
            className="min-w-48 flex-1 rounded-lg border bg-background p-3"
          />

          <select
            aria-label="Filter by category"
            value={category}
            onChange={event => {
              setCategory(event.target.value);
              setPage(1);
            }}
            className="rounded-lg border bg-background p-3"
          >
            <option value="">All Categories</option>

            {categories.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <button className={button}>
            <Search className="mr-2 inline" size={16} />
            Search
          </button>
        </form>

        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
            {error}
          </div>
        )}

        {notice && (
          <div role="status" className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
            {notice}
          </div>
        )}

        {decision && (
          <form
            onSubmit={review}
            className="space-y-4 rounded-xl border-2 border-primary bg-card p-6"
          >
            <h2 className="text-xl font-bold">
              Confirm Resource Review
            </h2>

            <p>{decision.resource.title}</p>

            <p className="text-sm font-semibold">
              Decision: {decision.status.toUpperCase()}
            </p>

            <label htmlFor="review-notes" className="block font-medium">
              Administrator Feedback
            </label>

            <textarea
              id="review-notes"
              required={decision.status === "rejected"}
              maxLength={1000}
              rows={4}
              value={notes}
              onChange={event => setNotes(event.target.value)}
              placeholder="Provide feedback to the contributor..."
              className="w-full rounded-lg border bg-background p-3"
            />

            <div className="flex gap-3">
              <button
                disabled={busy}
                className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-50"
              >
                {busy ? "Saving..." : "Confirm Decision"}
              </button>

              <button
                type="button"
                disabled={busy}
                className={button}
                onClick={() => setDecision(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="rounded-xl border bg-card p-10 text-center">
            Loading resources...
          </div>
        ) : error && !resources.length ? null :
          resources.length === 0 ? (
          <div className="rounded-xl border bg-card p-12 text-center">
            <BookOpen
              size={42}
              className="mx-auto mb-4 text-muted-foreground"
            />

            <h2 className="text-xl font-bold">
              No resources found
            </h2>

            <p className="mt-2 text-muted-foreground">
              Resources matching your selected filters will appear here.
            </p>
          </div>
        ) : (
          resources.map(resource => (
            <article
              key={resource.id}
              className="rounded-xl border bg-card p-6"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <span className="text-sm font-semibold text-primary">
                  {resource.category}
                </span>

                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusColors[resource.status] || "bg-muted"
                }`}>
                  {resource.status.toUpperCase()}
                </span>
              </div>

              <h2 className="mt-3 break-words text-xl font-bold">
                {resource.title}
              </h2>

              <p className="mt-3 whitespace-pre-wrap break-words">
                {resource.description}
              </p>

              <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                <p>Submitted by: {resource.author}</p>

                <p>
                  Submitted: {
                    new Date(resource.createdAt).toLocaleString()
                  }
                </p>
              </div>

              {safeLink(resource.resourceUrl) && (
                <a
                  href={safeLink(resource.resourceUrl)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-semibold text-primary"
                >
                  Inspect Resource
                  <ExternalLink size={16} />
                </a>
              )}

              {resource.reviewNotes && (
                <div className="mt-4 rounded-lg bg-muted p-4">
                  <strong>Review Feedback</strong>

                  <p className="mt-2 whitespace-pre-wrap break-words text-sm">
                    {resource.reviewNotes}
                  </p>
                </div>
              )}

              {resource.reviewedAt && (
                <p className="mt-3 text-xs text-muted-foreground">
                  Reviewed: {
                    new Date(resource.reviewedAt).toLocaleString()
                  }
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-3">

                {resource.status === "pending" && (
                  <>
                    <button
                      disabled={busy}
                      onClick={() => beginReview(resource, "approved")}
                      className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      <CheckCircle className="mr-2 inline" size={16} />
                      Approve
                    </button>

                    <button
                      disabled={busy}
                      onClick={() => beginReview(resource, "rejected")}
                      className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 disabled:opacity-50"
                    >
                      <XCircle className="mr-2 inline" size={16} />
                      Reject
                    </button>
                  </>
                )}

                {resource.status === "approved" && (
                  <button
                    disabled={busy}
                    className={button}
                    onClick={() => beginReview(resource, "archived")}
                  >
                    <Archive className="mr-2 inline" size={16} />
                    Archive Resource
                  </button>
                )}

              </div>
            </article>
          ))
        )}

        <div className="flex items-center justify-between">
          <button
            className={button}
            disabled={page === 1 || loading || busy}
            onClick={() => setPage(value => value - 1)}
          >
            Previous
          </button>

          <span>Page {page}</span>

          <button
            className={button}
            disabled={!hasMore || loading || busy}
            onClick={() => setPage(value => value + 1)}
          >
            Next
          </button>
        </div>

      </main>
    </div>
  );
}
