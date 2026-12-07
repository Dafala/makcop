import EventEngagementAnalytics from "@/components/analytics/EventEngagementAnalytics";
import WebsiteTrafficAnalytics from "@/components/analytics/WebsiteTrafficAnalytics";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Users, BarChart3,
  BookOpen, MessageSquare, Globe,
  Megaphone, RefreshCw, ShieldCheck,
  Download, Building2
} from "lucide-react";

type Metric = {
  label: string;
  total: number;
};

type Analytics = {
  generatedAt: string;
  membership: Metric[];
  growth: Metric[];
  countries: Metric[];
  organisations: Metric[];
  professions: Metric[];
  discussions: Metric[];
  discussionCategories: Metric[];
  resources: Metric[];
  resourceCategories: Metric[];
  announcements: Metric[];
  reports: Metric[];
};

function sum(rows: Metric[] = []) {
  return rows.reduce((total, item) => total + item.total, 0);
}

function count(rows: Metric[] = [], label: string) {
  return rows.find(item => item.label === label)?.total || 0;
}

function Breakdown({
  title,
  rows
}: {
  title: string;
  rows: Metric[];
}) {
  const max = Math.max(1, ...rows.map(item => item.total));

  return (
    <section className="rounded-xl border bg-card p-6">
      <h2 className="mb-5 text-lg font-bold">{title}</h2>

      {!rows.length && (
        <p className="text-sm text-muted-foreground">
          No records available.
        </p>
      )}

      <div className="space-y-4">
        {rows.map(item => (
          <div key={item.label}>
            <div className="mb-2 flex justify-between gap-3 text-sm">
              <span className="break-words capitalize">
                {item.label}
              </span>
              <strong>{item.total.toLocaleString()}</strong>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${item.total / max * 100}%`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AdminAnalytics() {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");

    fetch("/api/community/admin/analytics", {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to load analytics."
          );
        }

        return result;
      })
      .then(result => {
        if (controller.signal.aborted) return;

        setData(result);
        setLoading(false);
      })
      .catch(err => {
        if (!controller.signal.aborted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [revision]);

  function exportCSV() {
    if (!data) return;

    const quote = (value: unknown) => {
      let text = String(value ?? "");

      if (/^[\s]*[=+\-@]/.test(text) ||
          /^[\t\r\n]/.test(text)) {
        text = "'" + text;
      }

      return '"' + text.replace(/"/g, '""') + '"';
    };

    const rows = [["Indicator Group", "Indicator", "Total"]];

    Object.entries(data).forEach(([group, values]) => {
      if (!Array.isArray(values)) return;

      values.forEach((item: Metric) => {
        rows.push([
          group,
          item.label,
          String(item.total)
        ]);
      });
    });

    const csv = rows
      .map(row => row.map(quote).join(","))
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "datacop-community-analytics.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const approved = count(data?.resources, "approved");
  const archived = count(data?.resources, "archived");
  const rejected = count(data?.resources, "rejected");
  const reviewed = approved + archived + rejected;

  const approvalRate = reviewed
    ? `${((approved + archived) / reviewed * 100).toFixed(1)}%`
    : "N/A";

  const cards = [
    {
      title: "Registered Members",
      value: sum(data?.membership),
      icon: Users
    },
    {
      title: "Active Members",
      value: count(data?.membership, "active"),
      icon: ShieldCheck
    },
    {
      title: "New Members — 30 Days",
      value: sum(data?.growth),
      icon: Globe
    },
    {
      title: "Discussions",
      value: count(data?.discussions, "Visible discussions"),
      icon: MessageSquare
    },
    {
      title: "Approved Resources",
      value: approved,
      icon: BookOpen
    },
    {
      title: "Resource Approval Rate",
      value: approvalRate,
      icon: BarChart3
    },
    {
      title: "Published Announcements",
      value: count(data?.announcements, "published"),
      icon: Megaphone
    },
    {
      title: "Pending Content Reports",
      value: count(data?.reports, "pending"),
      icon: ShieldCheck
    }
  ];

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
              <BarChart3 />
              Community Analytics
            </h1>

            <p className="mt-2 text-muted-foreground">
              Monitor community growth, participation,
              knowledge sharing and programme performance.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              disabled={loading}
              onClick={() => setRevision(value => value + 1)}
              className="rounded-lg border px-4 py-3 font-semibold disabled:opacity-50"
            >
              <RefreshCw className="mr-2 inline" size={17} />
              Refresh
            </button>

            <button
              disabled={!data || loading || !!error}
              onClick={exportCSV}
              className="rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-50"
            >
              <Download className="mr-2 inline" size={17} />
              Export CSV
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 p-6">

        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border bg-card p-10 text-center">
            Loading community analytics...
          </div>
        ) : data && !error ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map(item => (
                <article
                  key={item.title}
                  className="rounded-xl border bg-card p-5"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                    <item.icon size={24} />
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {item.title}
                  </p>

                  <p className="mt-2 text-3xl font-bold">
                    {typeof item.value === "number"
                      ? item.value.toLocaleString()
                      : item.value}
                  </p>
                </article>
              ))}
            </div>

            <Breakdown
              title="Membership Growth — Last 30 Days"
              rows={data.growth}
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <Breakdown
                title="Membership Status"
                rows={data.membership}
              />

              <Breakdown
                title="Active Members by Country"
                rows={data.countries}
              />

              <Breakdown
                title="Institutional Representation"
                rows={data.organisations}
              />

              <Breakdown
                title="Professional Representation"
                rows={data.professions}
              />

              <Breakdown
                title="Community Engagement"
                rows={data.discussions}
              />

              <Breakdown
                title="Discussion Categories"
                rows={data.discussionCategories}
              />

              <Breakdown
                title="Resource Approval Status"
                rows={data.resources}
              />

              <Breakdown
                title="Approved Resources by Category"
                rows={data.resourceCategories}
              />

              <Breakdown
                title="Announcement Statistics"
                rows={data.announcements}
              />

              <Breakdown
                title="Content Moderation Reports"
                rows={data.reports}
              />
            </div>

            <div className="rounded-xl border bg-card p-5 text-sm text-muted-foreground">
              <strong>Data source:</strong> DataCoP community database.

              <p className="mt-2">
                Approval rate includes approved and subsequently
                archived resources, divided by all reviewed resources.
              </p>

              <p className="mt-2">
                Last refreshed: {
                  new Date(data.generatedAt).toLocaleString()
                }
              </p>
            </div>
          </>
        ) : null}
        <WebsiteTrafficAnalytics />
        <EventEngagementAnalytics />
      </main>
    </div>
  );
}
