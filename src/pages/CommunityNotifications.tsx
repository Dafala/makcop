import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell, Megaphone, BookOpen,
  MessageSquare, CheckCheck,
  ArrowLeft, ArrowRight, RefreshCw
} from "lucide-react";

const API = "/api/community/notifications";

type Notification = {
  eventKey: string;
  kind: string;
  title: string;
  description: string;
  createdAt: string;
  readAt: string | null;
};

const destinations: Record<string, string> = {
  announcement: "/community/announcements",
  resource: "/community/resources",
  discussion: "/community/discussions"
};

function NotificationIcon({ kind }: { kind: string }) {
  if (kind === "announcement") {
    return <Megaphone size={22} />;
  }

  if (kind === "resource") {
    return <BookOpen size={22} />;
  }

  return <MessageSquare size={22} />;
}

export function NotificationBell({ compact = false }: { compact?: boolean } = {}) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    let pending = false;

    async function refresh() {
      if (pending) return;
      pending = true;

      try {
        const response = await fetch(API, {
          credentials: "include"
        });

        if (!active) return;

        if (!response.ok) {
          setCount(null);
          return;
        }

        const data = await response.json();

        if (active) {
          setCount(Number(data.unreadCount));
        }

      } catch {
        if (active) setCount(null);
      } finally {
        pending = false;
      }
    }

    refresh();

    const timer = window.setInterval(refresh, 120000);

    window.addEventListener("focus", refresh);

    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };

  }, []);

  return (
    <Link
      to="/community/notifications"
      aria-label={`Notifications${count !== null ? `, ${count} unread` : ""}`}
      className={compact
        ? "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground transition hover:bg-primary-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        : "relative inline-flex items-center gap-3 rounded-xl border bg-card px-5 py-3 font-semibold transition hover:border-primary"}
    >
      <Bell className={compact ? "text-current" : "text-primary"} size={23} aria-hidden="true" />

      {!compact && <span>Notifications</span>}

      {count !== null && count > 0 && (
        <span className={"rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white" + (compact ? " absolute -right-2 -top-2 leading-none" : "")}>
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

export default function CommunityNotifications() {
  const [items, setItems] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setItems([]);
    setHasMore(false);

    const params = new URLSearchParams({
      page: String(page),
      unread: String(unreadOnly)
    });

    fetch(`${API}?${params}`, {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load notifications."
          );
        }

        return data;
      })
      .then(data => {
        if (controller.signal.aborted) return;

        setItems(data.notifications);
        setUnreadCount(data.unreadCount);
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

  }, [page, unreadOnly, revision]);

  async function markRead(eventKey?: string) {
    setBusy(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        `${API}/${eventKey ? "read" : "read-all"}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(
            eventKey ? { eventKey } : {}
          )
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update notifications."
        );
      }

      setNotice(data.message);
      setPage(1);
      setRevision(value => value + 1);

    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const button =
    "rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-muted disabled:opacity-40";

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
            <Bell />
            Notification Centre
          </h1>

          <p className="mt-3 opacity-90">
            Stay informed about your activities and
            updates across the DataCoP community.
          </p>

        </div>
      </section>

      <main className="container mx-auto max-w-5xl space-y-5 px-4 py-8">

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-5">

          <div>
            <h2 className="text-xl font-bold">
              Your Notifications
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {unreadCount} unread notifications
            </p>
          </div>

          <div className="flex flex-wrap gap-2">

            <button
              className={button}
              disabled={busy || loading}
              onClick={() =>
                setRevision(value => value + 1)
              }
            >
              <RefreshCw className="mr-2 inline" size={16} />
              Refresh
            </button>

            <button
              className={button}
              disabled={busy || loading || !unreadCount}
              onClick={() => markRead()}
            >
              <CheckCheck className="mr-2 inline" size={16} />
              Mark All as Read
            </button>

          </div>
        </div>

        <div className="flex gap-3">
          {[false, true].map(value => (
            <button
              key={String(value)}
              onClick={() => {
                setUnreadOnly(value);
                setPage(1);
              }}
              className={`rounded-lg px-5 py-3 text-sm font-semibold ${
                unreadOnly === value
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card"
              }`}
            >
              {value ? "Unread" : "All Notifications"}
            </button>
          ))}
        </div>

        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
            {error}
          </div>
        )}

        {notice && (
          <div role="status" className="rounded-lg border bg-card p-4">
            {notice}
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border bg-card p-10 text-center">
            Loading notifications...
          </div>
        ) : error ? null : items.length === 0 ? (
          <div className="rounded-xl border bg-card p-12 text-center">

            <Bell
              size={42}
              className="mx-auto mb-4 text-muted-foreground"
            />

            <h3 className="text-xl font-bold">
              No notifications
            </h3>

            <p className="mt-2 text-muted-foreground">
              New community updates will appear here.
            </p>
          </div>
        ) : (
          items.map(item => (
            <article
              key={item.eventKey}
              className={`flex flex-wrap items-start gap-4 rounded-xl border bg-card p-5 ${
                !item.readAt
                  ? "border-l-4 border-l-primary"
                  : ""
              }`}
            >

              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <NotificationIcon kind={item.kind} />
              </div>

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-bold">
                    {item.title}
                  </h3>

                  {!item.readAt && (
                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                      New
                    </span>
                  )}
                </div>

                <p className="mt-2 break-words text-sm">
                  {item.description}
                </p>

                <p className="mt-2 text-xs text-muted-foreground">
                  {new Date(item.createdAt).toLocaleString()}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4">

                  <Link
                    to={destinations[item.kind] || "/community/dashboard"}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    View Activity
                    <ArrowRight size={15} />
                  </Link>

                  {!item.readAt && (
                    <button
                      disabled={busy}
                      onClick={() =>
                        markRead(item.eventKey)
                      }
                      className="text-sm font-medium text-muted-foreground hover:text-primary disabled:opacity-50"
                    >
                      Mark as Read
                    </button>
                  )}

                </div>

              </div>

            </article>
          ))
        )}

        <div className="flex items-center justify-between">

          <button
            disabled={page === 1 || loading}
            className={button}
            onClick={() =>
              setPage(value => value - 1)
            }
          >
            Previous
          </button>

          <span>Page {page}</span>

          <button
            disabled={!hasMore || loading}
            className={button}
            onClick={() =>
              setPage(value => value + 1)
            }
          >
            Next
          </button>

        </div>

      </main>
    </div>
  );
}
