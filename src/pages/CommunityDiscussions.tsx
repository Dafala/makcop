import ReportContent from "@/components/community/ReportContent";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";

const API = "/api/community/discussions";

type ID = string | number;

type Category = {
  id: ID;
  name: string;
  slug: string;
  topicCount: number;
};

type Topic = {
  id: ID;
  title: string;
  excerpt: string;
  body?: string;
  category: string;
  author: string;
  createdAt: string;
  replyCount: number;
  isPinned: boolean | number;
  isLocked: boolean | number;
};

type Reply = {
  id: ID;
  body: string;
  author: string;
  createdAt: string;
  parentReplyId?: ID;
};

async function request(
  path: string,
  options: RequestInit = {}
) {
  const response = await fetch(`${API}${path}`, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (response.status === 401) {
    throw new Error("Please sign in to access discussions.");
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

export default function CommunityDiscussions() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selected, setSelected] = useState<Topic | null>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [replyPage, setReplyPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [creating, setCreating] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [reply, setReply] = useState("");
  const [parentReplyId, setParentReplyId] = useState<ID | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    request("/categories")
      .then(data => setCategories(data.categories))
      .catch(err => setError(err.message));
  }, [revision]);

  useEffect(() => {
    const controller = new AbortController();

    const params = new URLSearchParams({
      category,
      search,
      page: String(page),
    });

    setLoading(true);

    request(`/topics?${params}`, {
      signal: controller.signal,
    })
      .then(data => {
        setTopics(data.topics);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [category, search, page, revision]);

  async function openTopic(id: ID, nextPage = 1) {
    setError("");

    try {
      const data = await request(
        `/topics/${id}?page=${nextPage}`
      );

      setSelected(data.topic);
      setReplies(data.replies);
      setReplyPage(nextPage);
      setParentReplyId(null);
      setReply("");
      setCreating(false);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function createTopic(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const data = await request("/topics", {
        method: "POST",
        body: JSON.stringify({
          categoryId,
          title,
          body,
        }),
      });

      setCreating(false);
      setTitle("");
      setBody("");
      setRevision(value => value + 1);

      await openTopic(data.id);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function postReply(event: FormEvent) {
    event.preventDefault();

    if (!selected) return;

    setSaving(true);
    setError("");

    try {
      await request(`/topics/${selected.id}/replies`, {
        method: "POST",
        body: JSON.stringify({
          body: reply,
          parentReplyId,
        }),
      });

      setReply("");
      setParentReplyId(null);
      setRevision(value => value + 1);

      await openTopic(selected.id, replyPage);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border bg-background px-4 py-3 text-sm";

  const buttonClass =
    "rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50";

  return (
    <div className="min-h-screen bg-muted/30">
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-12">
          <Link
            to="/community/dashboard"
            className="text-sm opacity-80 hover:opacity-100"
          >
            ← Member Dashboard
          </Link>

          <h1 className="mt-4 text-3xl font-bold md:text-4xl">
            Community Discussions
          </h1>

          <p className="mt-3 max-w-2xl opacity-90">
            Connect with health data analysts, researchers
            and health informatics professionals. Exchange
            knowledge, ask questions and share experiences.
          </p>
        </div>
      </section>

      <div className="container mx-auto grid gap-6 px-4 py-8 lg:grid-cols-[270px_1fr]">

        <aside>
          <div className="rounded-xl border bg-card p-5">
            <h2 className="mb-4 font-bold">
              Discussion Categories
            </h2>

            <button
              onClick={() => {
                setCategory("");
                setPage(1);
                setSelected(null);
              }}
              className="mb-2 w-full rounded-lg bg-muted p-3 text-left text-sm font-semibold"
            >
              All Discussions
            </button>

            {categories.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCategory(item.slug);
                  setPage(1);
                  setSelected(null);
                }}
                className={`mb-1 flex w-full items-center justify-between gap-2 rounded-lg p-3 text-left text-sm ${
                  category === item.slug
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                <span>{item.name}</span>
                <span>{item.topicCount}</span>
              </button>
            ))}
          </div>
        </aside>

        <main className="min-w-0">

          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {error}

              <Link
                to="/community/login"
                className="ml-3 underline"
              >
                Sign in
              </Link>
            </div>
          )}

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">
              {selected ? "Discussion" : "Latest Discussions"}
            </h2>

            <button
              className={buttonClass}
              onClick={() => {
                setSelected(null);
                setCreating(value => !value);
              }}
            >
              {creating ? "Cancel" : "+ New Discussion"}
            </button>
          </div>

          {creating && (
            <form
              onSubmit={createTopic}
              className="mb-6 space-y-4 rounded-xl border bg-card p-6"
            >
              <h3 className="text-xl font-bold">
                Start a Discussion
              </h3>

              <select
                required
                className={inputClass}
                value={categoryId}
                onChange={e => setCategoryId(e.target.value)}
              >
                <option value="">Select category</option>

                {categories.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <input
                required
                minLength={5}
                maxLength={180}
                className={inputClass}
                placeholder="Discussion title"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />

              <textarea
                required
                minLength={10}
                maxLength={6000}
                rows={7}
                className={inputClass}
                placeholder="What would you like to discuss?"
                value={body}
                onChange={e => setBody(e.target.value)}
              />

              <p className="text-xs text-muted-foreground">
                Do not share identifiable patient information,
                confidential research data or personal records.
              </p>

              <button
                disabled={saving}
                className={buttonClass}
              >
                {saving ? "Publishing..." : "Publish Discussion"}
              </button>
            </form>
          )}

          {selected ? (
            <div className="space-y-5">

              <button
                className="text-sm font-semibold text-primary"
                onClick={() => setSelected(null)}
              >
                ← Back to Discussions
              </button>

              <article className="rounded-xl border bg-card p-6">
                <p className="text-sm font-semibold text-primary">
                  {selected.category}
                </p>

                <h2 className="mt-2 break-words text-2xl font-bold">
                  {selected.title}
                </h2>

                <p className="mt-2 text-xs text-muted-foreground">
                  {selected.author} ·{" "}
                  {new Date(selected.createdAt).toLocaleString()}
                </p>

                <p className="mt-5 whitespace-pre-wrap break-words leading-relaxed">
                  {selected.body}
                </p>
              </article>

              <ReportContent key={selected.id} topicId={selected.id} />
              <h3 className="text-lg font-bold">
                Discussion Replies
              </h3>

              {replies.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No replies yet. Start the conversation.
                </p>
              )}

              {replies.map(item => (
                <article
                  key={item.id}
                  className="rounded-xl border bg-card p-5"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <p className="font-semibold">{item.author}</p>

                    <p className="text-xs text-muted-foreground">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>

                  {item.parentReplyId != null && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Reply to comment #{item.parentReplyId}
                    </p>
                  )}

                  <p className="mt-3 whitespace-pre-wrap break-words">
                    {item.body}
                  </p>

                  <ReportContent topicId={selected.id} replyId={item.id} />
                  {!selected.isLocked && (
                    <button
                      onClick={() => setParentReplyId(item.id)}
                      className="mt-3 text-sm font-semibold text-primary"
                    >
                      Reply
                    </button>
                  )}
                </article>
              ))}

              <div className="flex justify-between">
                <button
                  disabled={replyPage === 1}
                  onClick={() => openTopic(selected.id, replyPage - 1)}
                  className="text-sm disabled:opacity-40"
                >
                  Previous replies
                </button>

                <button
                  disabled={replies.length < 100}
                  onClick={() => openTopic(selected.id, replyPage + 1)}
                  className="text-sm disabled:opacity-40"
                >
                  More replies
                </button>
              </div>

              {!selected.isLocked ? (
                <form
                  onSubmit={postReply}
                  className="space-y-4 rounded-xl border bg-card p-5"
                >
                  <h3 className="font-bold">Add a Reply</h3>

                  {parentReplyId !== null && (
                    <div className="flex justify-between rounded-lg bg-muted p-3 text-sm">
                      Replying to comment #{parentReplyId}

                      <button
                        type="button"
                        onClick={() => setParentReplyId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  )}

                  <textarea
                    required
                    minLength={2}
                    maxLength={6000}
                    rows={4}
                    className={inputClass}
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    placeholder="Share your contribution..."
                  />

                  <button
                    disabled={saving}
                    className={buttonClass}
                  >
                    {saving ? "Posting..." : "Post Reply"}
                  </button>
                </form>
              ) : (
                <div className="rounded-lg bg-muted p-4">
                  This discussion has been locked.
                </div>
              )}
            </div>
          ) : (
            <>
              <input
                className={`${inputClass} mb-5`}
                placeholder="Search discussions..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />

              {loading ? (
                <div className="rounded-xl border bg-card p-8 text-center">
                  Loading discussions...
                </div>
              ) : topics.length === 0 ? (
                <div className="rounded-xl border bg-card p-10 text-center">
                  <h3 className="text-xl font-bold">
                    No discussions found
                  </h3>

                  <p className="mt-2 text-muted-foreground">
                    Be the first to start a conversation.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {topics.map(item => (
                    <button
                      key={item.id}
                      onClick={() => openTopic(item.id)}
                      className="w-full rounded-xl border bg-card p-5 text-left transition hover:shadow-md"
                    >
                      <div className="mb-2 flex flex-wrap gap-2 text-xs font-semibold">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                          {item.category}
                        </span>

                        {!!item.isPinned && <span>Pinned</span>}
                        {!!item.isLocked && <span>Locked</span>}
                      </div>

                      <h3 className="break-words text-lg font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-2 break-words text-sm text-muted-foreground">
                        {item.excerpt}
                      </p>

                      <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
                        <span>
                          {item.author} ·{" "}
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>

                        <span>{item.replyCount} replies</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between">
                <button
                  disabled={page === 1 || loading}
                  onClick={() => setPage(value => value - 1)}
                  className="text-sm font-semibold disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm">Page {page}</span>

                <button
                  disabled={topics.length < 20 || loading}
                  onClick={() => setPage(value => value + 1)}
                  className="text-sm font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
