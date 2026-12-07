import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen, Search, Plus, ExternalLink,
  FileText, ArrowLeft, Clock
} from "lucide-react";

const API = "/api/community/resources";

type Resource = {
  id: string | number;
  title: string;
  description: string;
  category: string;
  resourceUrl: string;
  status: string;
  author: string;
  createdAt: string;
  reviewNotes?: string;
  reviewedAt?: string;
};

async function request(
  path = "",
  options: RequestInit = {}
) {
  const response = await fetch(`${API}${path}`, {
    credentials: "include",
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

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

const initialForm = {
  title: "",
  description: "",
  category: "",
  resourceUrl: ""
};

export default function CommunityResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [tab, setTab] = useState("library");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [revision, setRevision] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    request("/categories", {
      signal: controller.signal
    })
      .then(data => setCategories(data.categories))
      .catch(err => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (tab === "submit") return;

    const controller = new AbortController();

    setLoading(true);
    setError("");
    setResources([]);
    setHasMore(false);

    const params = new URLSearchParams({
      category,
      search: query,
      page: String(page)
    });

    const path = tab === "mine"
      ? `/mine?${params}`
      : `/?${params}`;

    request(path, { signal: controller.signal })
      .then(data => {
        if (controller.signal.aborted) return;
        setResources(data.resources);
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
  }, [tab, category, query, page, revision]);

  function changeTab(value: string) {
    setTab(value);
    setPage(1);
    setCategory("");
    setSearch("");
    setQuery("");
    setError("");
    setNotice("");
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const data = await request("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      setForm(initialForm);
      changeTab("mine");
      setNotice(data.message);
      setRevision(value => value + 1);

    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border bg-background px-4 py-3 text-sm";

  const primaryButton =
    "rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50";

  const statusColors: Record<string, string> = {
    approved: "bg-green-100 text-green-800",
    pending: "bg-amber-100 text-amber-800",
    rejected: "bg-red-100 text-red-800",
    archived: "bg-muted text-muted-foreground"
  };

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

          <h1 className="mt-5 flex items-center gap-3 text-3xl font-bold md:text-4xl">
            <BookOpen />
            Community Resource Library
          </h1>

          <p className="mt-3 max-w-3xl opacity-90">
            Discover and share research publications,
            analytical tools, training materials and digital
            health resources contributed by the DataCoP community.
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">

        <div className="mb-6 flex flex-wrap gap-3">
          {[
            ["library", "Resource Library"],
            ["mine", "My Submissions"],
            ["submit", "Submit Resource"]
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => changeTab(value)}
              className={`rounded-lg px-5 py-3 text-sm font-semibold ${
                tab === value
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
            {error}
            <Link
              to="/community/login"
              className="ml-3 underline"
            >
              Sign in
            </Link>
          </div>
        )}

        {notice && (
          <div role="status" className="mb-5 rounded-lg border bg-card p-4">
            {notice}
          </div>
        )}

        {tab === "submit" ? (

          <form
            onSubmit={submit}
            className="mx-auto max-w-3xl space-y-5 rounded-xl border bg-card p-6"
          >
            <h2 className="flex items-center gap-2 text-2xl font-bold">
              <Plus /> Submit a Resource
            </h2>

            <div>
              <label htmlFor="resource-title" className="mb-2 block font-medium">
                Resource Title
              </label>
              <input
                id="resource-title"
                required
                minLength={5}
                maxLength={200}
                className={inputClass}
                value={form.title}
                onChange={e => setForm({
                  ...form, title: e.target.value
                })}
              />
            </div>

            <div>
              <label htmlFor="resource-category" className="mb-2 block font-medium">
                Category
              </label>

              <select
                id="resource-category"
                required
                className={inputClass}
                value={form.category}
                onChange={e => setForm({
                  ...form, category: e.target.value
                })}
              >
                <option value="">Select category</option>

                {categories.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="resource-description" className="mb-2 block font-medium">
                Description
              </label>
              <textarea
                id="resource-description"
                required
                minLength={10}
                maxLength={2000}
                rows={6}
                className={inputClass}
                value={form.description}
                onChange={e => setForm({
                  ...form, description: e.target.value
                })}
              />
            </div>

            <div>
              <label htmlFor="resource-url" className="mb-2 block font-medium">
                Resource URL
              </label>
              <input
                id="resource-url"
                required
                type="url"
                pattern="https://.*"
                maxLength={2048}
                placeholder="https://..."
                className={inputClass}
                value={form.resourceUrl}
                onChange={e => setForm({
                  ...form, resourceUrl: e.target.value
                })}
              />
            </div>

            <div className="rounded-lg bg-muted p-4 text-sm">
              <strong>Responsible resource sharing</strong>

              <p className="mt-2 text-muted-foreground">
                Share only resources you have permission to
                distribute. Do not submit confidential patient
                records, restricted datasets or identifiable
                research participant information.
                All submissions require administrator approval.
              </p>
            </div>

            <button
              className={primaryButton}
              disabled={saving || !categories.length}
            >
              {saving
                ? "Submitting..."
                : "Submit for Approval"}
            </button>
          </form>

        ) : (

          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">

            <aside className="self-start rounded-xl border bg-card p-5">

              <h2 className="mb-4 font-bold">
                Resource Categories
              </h2>

              {["", ...categories].map(item => (
                <button
                  key={item}
                  onClick={() => {
                    setCategory(item);
                    setPage(1);
                  }}
                  className={`mb-1 w-full rounded-lg p-3 text-left text-sm ${
                    category === item
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  {item || "All Resources"}
                </button>
              ))}
            </aside>

            <section className="min-w-0">

              <h2 className="mb-5 text-2xl font-bold">
                {tab === "mine"
                  ? "My Submitted Resources"
                  : "Available Resources"}
              </h2>

              <form
                onSubmit={e => {
                  e.preventDefault();
                  setQuery(search);
                  setPage(1);
                }}
                className="mb-6 flex gap-2"
              >
                <input
                  className={inputClass}
                  placeholder="Search resources..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />

                <button className={primaryButton}>
                  <Search size={18} />
                </button>
              </form>

              {loading ? (
                <div className="rounded-xl border bg-card p-10 text-center">
                  Loading resources...
                </div>
              ) : error ? null : resources.length === 0 ? (
                <div className="rounded-xl border bg-card p-10 text-center">
                  <BookOpen
                    size={42}
                    className="mx-auto mb-4 text-muted-foreground"
                  />

                  <h3 className="text-xl font-bold">
                    No resources found
                  </h3>

                  <p className="mt-2 text-muted-foreground">
                    Contribute useful resources to the community.
                  </p>

                  <button
                    onClick={() => changeTab("submit")}
                    className={`${primaryButton} mt-5`}
                  >
                    Submit a Resource
                  </button>
                </div>
              ) : (

                <div className="grid gap-5 xl:grid-cols-2">

                  {resources.map(resource => (
                    <article
                      key={resource.id}
                      className="flex flex-col rounded-xl border bg-card p-6 transition hover:shadow-md"
                    >

                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="rounded-lg bg-primary/10 p-3 text-primary">
                          <FileText size={24} />
                        </div>

                        {tab === "mine" && (
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusColors[resource.status] ||
                            "bg-muted"
                          }`}>
                            {resource.status.toUpperCase()}
                          </span>
                        )}
                      </div>

                      <p className="text-xs font-semibold text-primary">
                        {resource.category}
                      </p>

                      <h3 className="mt-2 break-words text-lg font-bold">
                        {resource.title}
                      </h3>

                      <p className="mt-3 whitespace-pre-wrap break-words text-sm text-muted-foreground">
                        {resource.description}
                      </p>

                      <p className="mt-4 text-xs text-muted-foreground">
                        Contributed by {resource.author}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(resource.createdAt).toLocaleDateString()}
                      </p>

                      {tab === "mine" &&
                        resource.status === "pending" && (
                        <p className="mt-4 flex items-center gap-2 text-sm text-amber-700">
                          <Clock size={16} />
                          Awaiting administrator approval
                        </p>
                      )}

                      {tab === "mine" && resource.reviewNotes && (
                        <div className="mt-4 rounded-lg bg-muted p-3 text-sm">
                          <strong>Administrator feedback</strong>
                          <p className="mt-2 whitespace-pre-wrap break-words">
                            {resource.reviewNotes}
                          </p>
                        </div>
                      )}

                      <div className="mt-auto pt-5">
                        {safeLink(resource.resourceUrl) && (
                          <a
                            href={safeLink(resource.resourceUrl)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-semibold text-primary"
                          >
                            Open Resource
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>

                    </article>
                  ))}

                </div>
              )}

              <div className="mt-6 flex items-center justify-between">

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

            </section>
          </div>
        )}
      </main>
    </div>
  );
}
