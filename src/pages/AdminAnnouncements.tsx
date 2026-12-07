import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Megaphone, ArrowLeft, Plus, Pencil,
  Send, Archive, Search
} from "lucide-react";

const API = "/api/community/admin/announcements";

type Announcement = {
  id: string | number;
  title: string;
  body: string;
  category: string;
  priority: string;
  status: string;
  createdAt: string;
  publishedAt: string | null;
};

const initialForm = {
  title: "",
  body: "",
  category: "",
  priority: "normal"
};

async function request(
  path = "",
  options: RequestInit = {}
) {
  const response = await fetch(`${API}${path}`, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

export default function AdminAnnouncements() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [revision, setRevision] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState<string | number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    request("/categories")
      .then(data => setCategories(data.categories))
      .catch(err => setError(err.message));
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setItems([]);
    setHasMore(false);

    const params = new URLSearchParams({
      status,
      search: query,
      page: String(page)
    });

    request(`/?${params}`, {
      signal: controller.signal
    })
      .then(data => {
        if (controller.signal.aborted) return;
        setItems(data.announcements);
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
  }, [status, query, page, revision]);

  function startNew() {
    setEditing(null);
    setForm(initialForm);
    setShowForm(true);
    setError("");
    setNotice("");
  }

  function startEdit(item: Announcement) {
    setEditing(item.id);

    setForm({
      title: item.title,
      body: item.body,
      category: item.category,
      priority: item.priority
    });

    setShowForm(true);
    setNotice("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(event: FormEvent) {
    event.preventDefault();

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const data = await request(
        editing !== null ? `/${editing}` : "/",
        {
          method: editing !== null ? "PATCH" : "POST",
          body: JSON.stringify(form)
        }
      );

      setNotice(data.message);
      setShowForm(false);
      setEditing(null);
      setForm(initialForm);
      setRevision(value => value + 1);

    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function changeStatus(
    id: string | number,
    nextStatus: string
  ) {
    if (!window.confirm(
      nextStatus === "published"
        ? "Publish this announcement to all members?"
        : "Archive this announcement?"
    )) return;

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const data = await request(`/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus })
      });

      setNotice(data.message);
      setRevision(value => value + 1);

    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border bg-background px-4 py-3 text-sm";

  const button =
    "rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-muted disabled:opacity-40";

  const primary =
    "rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50";

  const statusColors: Record<string, string> = {
    draft: "bg-amber-100 text-amber-800",
    published: "bg-green-100 text-green-800",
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

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-bold">
              <Megaphone />
              Community Announcements
            </h1>

            <p className="mt-2 text-muted-foreground">
              Manage community notices, opportunities,
              training and institutional updates.
            </p>
          </div>

          <button
            disabled={busy}
            onClick={startNew}
            className={primary}
          >
            <Plus className="mr-2 inline" size={18} />
            New Announcement
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 p-6">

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

        {showForm && (
          <form
            onSubmit={save}
            className="space-y-5 rounded-xl border bg-card p-6"
          >
            <h2 className="text-xl font-bold">
              {editing !== null
                ? "Edit Announcement"
                : "Create Announcement"}
            </h2>

            <label className="block font-medium">
              Announcement Title
              <input
                required
                minLength={5}
                maxLength={200}
                className={`${inputClass} mt-2`}
                value={form.title}
                onChange={e => setForm({
                  ...form, title: e.target.value
                })}
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block font-medium">
                Category
                <select
                  required
                  className={`${inputClass} mt-2`}
                  value={form.category}
                  onChange={e => setForm({
                    ...form, category: e.target.value
                  })}
                >
                  <option value="">Select category</option>

                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block font-medium">
                Priority
                <select
                  className={`${inputClass} mt-2`}
                  value={form.priority}
                  onChange={e => setForm({
                    ...form, priority: e.target.value
                  })}
                >
                  <option value="normal">Normal</option>
                  <option value="important">Important</option>
                  <option value="urgent">Urgent</option>
                </select>
              </label>
            </div>

            <label className="block font-medium">
              Announcement Content
              <textarea
                required
                minLength={10}
                maxLength={6000}
                rows={10}
                className={`${inputClass} mt-2`}
                value={form.body}
                onChange={e => setForm({
                  ...form, body: e.target.value
                })}
              />
            </label>

            <p className="text-xs text-muted-foreground">
              {form.body.length}/6000 characters
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                disabled={busy || !categories.length}
                className={primary}
              >
                {busy
                  ? "Saving..."
                  : editing !== null
                    ? "Save Changes"
                    : "Save Draft"}
              </button>

              <button
                type="button"
                disabled={busy}
                className={button}
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-wrap gap-3">
          {["", "draft", "published", "archived"].map(value => (
            <button
              key={value}
              onClick={() => {
                setStatus(value);
                setPage(1);
              }}
              className={`rounded-lg px-5 py-3 text-sm font-semibold ${
                status === value
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card"
              }`}
            >
              {value
                ? value.charAt(0).toUpperCase() + value.slice(1)
                : "All Announcements"}
            </button>
          ))}
        </div>

        <form
          className="flex gap-3 rounded-xl border bg-card p-4"
          onSubmit={event => {
            event.preventDefault();
            setQuery(search);
            setPage(1);
          }}
        >
          <input
            aria-label="Search announcements"
            placeholder="Search announcements..."
            className={inputClass}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <button className={button} aria-label="Search">
            <Search size={18} />
          </button>
        </form>

        {loading ? (
          <div className="rounded-xl border bg-card p-10 text-center">
            Loading announcements...
          </div>
        ) : !items.length && !error ? (
          <div className="rounded-xl border bg-card p-12 text-center">
            <Megaphone
              size={42}
              className="mx-auto mb-4 text-muted-foreground"
            />

            <h2 className="text-xl font-bold">
              No announcements found
            </h2>

            <button
              onClick={startNew}
              className={`${primary} mt-5`}
            >
              Create Announcement
            </button>
          </div>
        ) : (
          items.map(item => (
            <article
              key={item.id}
              className="rounded-xl border bg-card p-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-primary">
                  {item.category}
                </span>

                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusColors[item.status] || "bg-muted"
                }`}>
                  {item.status.toUpperCase()}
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

              <h2 className="mt-4 break-words text-xl font-bold">
                {item.title}
              </h2>

              <p className="mt-3 whitespace-pre-wrap break-words">
                {item.body}
              </p>

              <p className="mt-4 text-xs text-muted-foreground">
                Created: {new Date(item.createdAt).toLocaleString()}
              </p>

              {item.publishedAt && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Published: {new Date(item.publishedAt).toLocaleString()}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-3">

                {item.status !== "archived" && (
                  <button
                    disabled={busy}
                    className={button}
                    onClick={() => startEdit(item)}
                  >
                    <Pencil className="mr-2 inline" size={15} />
                    Edit
                  </button>
                )}

                {item.status === "draft" && (
                  <button
                    disabled={busy}
                    className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    onClick={() => changeStatus(item.id, "published")}
                  >
                    <Send className="mr-2 inline" size={15} />
                    Publish
                  </button>
                )}

                {item.status === "published" && (
                  <button
                    disabled={busy}
                    className={button}
                    onClick={() => changeStatus(item.id, "archived")}
                  >
                    <Archive className="mr-2 inline" size={15} />
                    Archive
                  </button>
                )}
              </div>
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
