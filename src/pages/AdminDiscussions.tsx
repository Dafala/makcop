import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, MessageSquare, Pin, Lock,
  EyeOff, History, Search
} from "lucide-react";

const API = "/api/community/admin/discussions";

type Topic = {
  id: number | string;
  title: string;
  body: string;
  author: string;
  category: string;
  status: string;
  isPinned: number | boolean;
  isLocked: number | boolean;
  replyCount: number;
  createdAt: string;
};

type Reply = {
  id: number | string;
  author: string;
  body: string;
  status: string;
  createdAt: string;
};

type Log = {
  id: number | string;
  adminName: string;
  topicId: number | string;
  replyId: number | string | null;
  action: string;
  previousValue: string;
  newValue: string;
  createdAt: string;
};

async function request(path: string, action?: string) {
  const response = await fetch(`${API}${path}`, {
    credentials: "include",
    ...(action ? {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action })
    } : {})
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

export default function AdminDiscussions() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [logs, setLogs] = useState<Log[]>([]);
  const [tab, setTab] = useState("topics");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState<Topic | null>(null);
  const [page, setPage] = useState(1);
  const [replyPage, setReplyPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [moreReplies, setMoreReplies] = useState(false);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    const params = new URLSearchParams({
      search: query,
      status,
      page: String(page)
    });

    const path = tab === "topics"
      ? `/topics?${params}`
      : `/audit-logs?page=${page}`;

    request(path)
      .then(data => {
        if (!active) return;
        if (tab === "topics") setTopics(data.topics);
        else setLogs(data.logs);
        setHasMore(data.hasMore);
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [tab, query, status, page, revision]);

  useEffect(() => {
    if (!selected) return;

    let active = true;
    setReplies([]);

    request(`/topics/${selected.id}/replies?page=${replyPage}`)
      .then(data => {
        if (!active) return;
        setReplies(data.replies);
        setMoreReplies(data.hasMore);
      })
      .catch(err => {
        if (active) setError(err.message);
      });

    return () => { active = false; };
  }, [selected, replyPage, revision]);

  async function moderate(path: string, action: string) {
    if (!window.confirm(`Confirm action: ${action}?`)) return;

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const data = await request(path, action);
      setNotice(data.message);
      setRevision(value => value + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const button =
    "rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted disabled:opacity-40";

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-card px-6 py-6">
        <Link
          to="/community/admin"
          className="flex items-center gap-2 text-sm text-primary"
        >
          <ArrowLeft size={16} /> Administration Dashboard
        </Link>

        <Link to="/community/admin/discussion-reports" className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-primary-foreground">Content Reports Centre</Link>
        <h1 className="mt-4 text-3xl font-bold">
          Discussion Management
        </h1>

        <p className="mt-2 text-muted-foreground">
          Manage professional discussions, community engagement
          and content moderation.
        </p>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 p-6">
        <div className="flex flex-wrap gap-3">
          <button className={button} onClick={() => {
            setTab("topics"); setPage(1); setSelected(null);
          }}>
            <MessageSquare className="mr-2 inline" size={16} />
            Discussions
          </button>

          <button className={button} onClick={() => {
            setTab("logs"); setPage(1); setSelected(null);
          }}>
            <History className="mr-2 inline" size={16} />
            Moderation History
          </button>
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

        {tab === "topics" && (
          <form
            className="flex flex-wrap gap-3 rounded-xl border bg-card p-4"
            onSubmit={event => {
              event.preventDefault();
              setQuery(search);
              setPage(1);
            }}
          >
            <input
              className="min-w-48 flex-1 rounded-lg border bg-background p-3"
              placeholder="Search discussions..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            <select
              className="rounded-lg border bg-background p-3"
              value={status}
              onChange={event => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All statuses</option>
              <option value="visible">Visible</option>
              <option value="hidden">Hidden</option>
            </select>

            <button className={button}>
              <Search className="mr-2 inline" size={16} />
              Search
            </button>
          </form>
        )}

        {loading ? (
          <div className="rounded-xl border bg-card p-8 text-center">
            Loading records...
          </div>
        ) : tab === "topics" ? (
          <div className="space-y-4">
            {!topics.length && (
              <div className="rounded-xl border bg-card p-10 text-center">
                No discussions found.
              </div>
            )}

            {topics.map(topic => (
              <article key={topic.id} className="rounded-xl border bg-card p-6">
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-muted-foreground">
                  <span>{topic.category}</span>
                  <span>{topic.status.toUpperCase()}</span>
                  {!!topic.isPinned && <span>PINNED</span>}
                  {!!topic.isLocked && <span>LOCKED</span>}
                </div>

                <h2 className="mt-3 break-words text-xl font-bold">
                  {topic.title}
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  {topic.author} · {topic.replyCount} replies
                </p>

                <p className="mt-4 whitespace-pre-wrap break-words">
                  {topic.body}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button disabled={busy} className={button}
                    onClick={() => moderate(
                      `/topics/${topic.id}`,
                      topic.isPinned ? "unpin" : "pin"
                    )}>
                    <Pin className="mr-1 inline" size={15} />
                    {topic.isPinned ? "Unpin" : "Pin"}
                  </button>

                  <button disabled={busy} className={button}
                    onClick={() => moderate(
                      `/topics/${topic.id}`,
                      topic.isLocked ? "unlock" : "lock"
                    )}>
                    <Lock className="mr-1 inline" size={15} />
                    {topic.isLocked ? "Unlock" : "Lock"}
                  </button>

                  <button disabled={busy} className={button}
                    onClick={() => moderate(
                      `/topics/${topic.id}`,
                      topic.status === "hidden" ? "restore" : "hide"
                    )}>
                    <EyeOff className="mr-1 inline" size={15} />
                    {topic.status === "hidden" ? "Restore" : "Hide"}
                  </button>

                  <button className={button} onClick={() => {
                    setSelected(topic); setReplyPage(1);
                  }}>
                    Manage Replies
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted">
                <tr>
                  {["Administrator", "Action", "Topic",
                    "Reply", "Previous", "New", "Date"].map(item => (
                    <th key={item} className="p-4">{item}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {logs.map(log => (
                  <tr key={log.id} className="border-b">
                    <td className="p-4">{log.adminName}</td>
                    <td className="p-4">{log.action}</td>
                    <td className="p-4">{log.topicId}</td>
                    <td className="p-4">{log.replyId ?? "—"}</td>
                    <td className="p-4">{log.previousValue}</td>
                    <td className="p-4">{log.newValue}</td>
                    <td className="p-4">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}

                {!logs.length && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center">
                      No moderation history yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between">
          <button className={button} disabled={page === 1 || loading}
            onClick={() => setPage(value => value - 1)}>
            Previous
          </button>
          <span>Page {page}</span>
          <button className={button} disabled={!hasMore || loading}
            onClick={() => setPage(value => value + 1)}>
            Next
          </button>
        </div>

        {selected && tab === "topics" && (
          <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="flex justify-between gap-3">
              <h2 className="text-xl font-bold">
                Replies: {selected.title}
              </h2>
              <button className={button} onClick={() => setSelected(null)}>
                Close
              </button>
            </div>

            {!replies.length && <p>No replies to display.</p>}

            {replies.map(reply => (
              <article key={reply.id} className="rounded-lg border p-4">
                <div className="flex justify-between gap-2">
                  <strong>{reply.author}</strong>
                  <span>{reply.status}</span>
                </div>

                <p className="my-3 whitespace-pre-wrap break-words">
                  {reply.body}
                </p>

                <button className={button} disabled={busy}
                  onClick={() => moderate(
                    `/topics/${selected.id}/replies/${reply.id}`,
                    reply.status === "hidden" ? "restore" : "hide"
                  )}>
                  {reply.status === "hidden" ? "Restore Reply" : "Hide Reply"}
                </button>
              </article>
            ))}

            <div className="flex justify-between">
              <button className={button} disabled={replyPage === 1}
                onClick={() => setReplyPage(value => value - 1)}>
                Previous Replies
              </button>

              <button className={button} disabled={!moreReplies}
                onClick={() => setReplyPage(value => value + 1)}>
                More Replies
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
