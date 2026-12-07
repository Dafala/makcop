import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Megaphone, ArrowLeft, ArrowRight,
  Bell, Search, CalendarDays
} from "lucide-react";

const API = "/api/community/announcements";

type Announcement = {
  id: string | number;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishedAt: string | null;
};

export function AnnouncementFeed({
  compact = false
}: {
  compact?: boolean;
}) {
  const [items, setItems] = useState<Announcement[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    if (compact) return;

    const controller = new AbortController();

    fetch(`${API}/categories`, {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        if (!response.ok) return;
        const data = await response.json();
        setCategories(data.categories || []);
      })
      .catch(() => {});

    return () => controller.abort();
  }, [compact]);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setUnauthorized(false);
    setItems([]);
    setHasMore(false);

    const params = new URLSearchParams({
      category,
      search: query,
      page: String(page)
    });

    fetch(`${API}?${params}`, {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        if (controller.signal.aborted) return;

        if (response.status === 401) {
          setUnauthorized(true);
          setLoading(false);
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load announcements."
          );
        }

        if (controller.signal.aborted) return;

        setItems(
          compact
            ? data.announcements.slice(0, 3)
            : data.announcements
        );

        setHasMore(data.hasMore);
        setLoading(false);
      })
      .catch(err => {
        if (!controller.signal.aborted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();

  }, [compact, category, query, page]);

  if (compact && unauthorized) return null;

  return (
    <section className="space-y-5">

      {compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <Megaphone className="text-primary" />
            Latest Announcements
          </h2>

          <Link
            to="/community/announcements"
            className="flex items-center gap-2 text-sm font-semibold text-primary"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {!compact && (
        <form
          className="flex flex-wrap gap-3 rounded-xl border bg-card p-4"
          onSubmit={event => {
            event.preventDefault();
            setQuery(search);
            setPage(1);
          }}
        >
          <input
            aria-label="Search announcements"
            placeholder="Search announcements..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="min-w-48 flex-1 rounded-lg border bg-background p-3"
          />

          <select
            aria-label="Filter by category"
            value={category}
            onChange={e => {
              setCategory(e.target.value);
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

          <button className="rounded-lg bg-primary px-5 py-3 text-primary-foreground">
            <Search size={18} />
          </button>
        </form>
      )}

      {loading ? (
        <div className="rounded-xl border bg-card p-8 text-center">
          Loading announcements...
        </div>
      ) : unauthorized ? (
        <div className="rounded-xl border bg-card p-8 text-center">
          <p>Please sign in to view announcements.</p>

          <Link
            to="/community/login"
            className="mt-4 inline-block font-semibold text-primary"
          >
            Member Sign In
          </Link>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
        >
          {error}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border bg-card p-8 text-center">
          <Bell
            size={36}
            className="mx-auto mb-3 text-muted-foreground"
          />

          <h3 className="font-bold">
            No announcements available
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Community updates will appear here when published.
          </p>
        </div>
      ) : (
        <div className={
          compact
            ? "grid gap-5 md:grid-cols-3"
            : "space-y-5"
        }>
          {items.map(item => (
            <article
              key={item.id}
              className={`rounded-xl border bg-card p-6 ${
                item.priority === "urgent"
                  ? "border-l-4 border-l-red-600"
                  : item.priority === "important"
                    ? "border-l-4 border-l-amber-500"
                    : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-primary">
                  {item.category}
                </span>

                {item.priority !== "normal" && (
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.priority === "urgent"
                      ? "bg-red-100 text-red-800"
                      : "bg-amber-100 text-amber-800"
                  }`}>
                    {item.priority.toUpperCase()}
                  </span>
                )}
              </div>

              <h3 className="mt-3 break-words text-xl font-bold">
                {item.title}
              </h3>

              <p className={`mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed ${
                compact ? "line-clamp-4" : ""
              }`}>
                {item.body}
              </p>

              {item.publishedAt && (
                <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarDays size={15} />

                  {new Date(item.publishedAt)
                    .toLocaleDateString("en-GB")}
                </div>
              )}

              {compact && (
                <Link
                  to="/community/announcements"
                  className="mt-4 inline-block text-sm font-semibold text-primary"
                >
                  View Announcements
                </Link>
              )}
            </article>
          ))}
        </div>
      )}

      {!compact && !unauthorized && !error && (
        <div className="flex items-center justify-between">
          <button
            disabled={page === 1 || loading}
            onClick={() => setPage(value => value - 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm">Page {page}</span>

          <button
            disabled={!hasMore || loading}
            onClick={() => setPage(value => value + 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

export default function CommunityAnnouncements() {
  return (
    <div className="min-h-screen bg-muted/30">

      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-12">
          <Link
            to="/community/dashboard"
            className="flex items-center gap-2 text-sm"
          >
            <ArrowLeft size={16} />
            Member Dashboard
          </Link>

          <h1 className="mt-5 flex items-center gap-3 text-4xl font-bold">
            <Megaphone />
            Community Announcements
          </h1>

          <p className="mt-3 max-w-3xl opacity-90">
            Stay informed about DataCoP activities,
            research opportunities, professional development,
            funding calls and community updates.
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        <AnnouncementFeed />
      </main>

    </div>
  );
}
