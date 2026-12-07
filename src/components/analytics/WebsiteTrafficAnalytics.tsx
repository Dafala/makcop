import { useEffect, useState } from "react";
import {
  Eye, CalendarDays, TrendingUp,
  BarChart3, Download, RefreshCw, Globe
} from "lucide-react";

type TrafficData = {
  environment: string;
  generatedAt: string;
  totalViews: number;
  last30Days: number;
  daily: { date: string; views: number }[];
  pages: { page: string; views: number }[];
};

const pageNames: Record<string, string> = {
  "/": "Homepage",
  "/about": "About DataCoP",
  "/about-cop": "About DataCoP",
  "/knowledge-hub": "Knowledge Hub",
  "/patterns": "Patterns",
  "/community": "Community",
  "/events": "Events",
  "/survey": "Survey",
  "/publications": "Publications",
  "/contact": "Contact",
  "/register/q4-2026": "Q4 Webinar Registration"
};

function pageName(path: string) {
  return pageNames[path] || path;
}

export default function WebsiteTrafficAnalytics() {
  const [data, setData] = useState<TrafficData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");

    fetch("/api/community/admin/traffic", {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to load traffic analytics."
          );
        }

        if (!Array.isArray(result.daily) ||
            !Array.isArray(result.pages)) {
          throw new Error("Invalid traffic analytics response.");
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

  const today = data
    ? new Date(data.generatedAt).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  const dailyMap = new Map(
    (data?.daily || []).map(item => [item.date, item.views])
  );

  const daily = Array.from({ length: 30 }, (_, index) => {
    const date = new Date(today + "T00:00:00Z");

    date.setUTCDate(date.getUTCDate() - (29 - index));

    const key = date.toISOString().slice(0, 10);

    return {
      date: key,
      views: dailyMap.get(key) || 0
    };
  });

  const todayViews = dailyMap.get(today) || 0;
  const maxViews = Math.max(1, ...daily.map(item => item.views));

  const rankedPages = [...(data?.pages || [])]
    .sort((a, b) => b.views - a.views);

  const topPage = rankedPages[0];

  function exportCSV() {
    if (!data || error) return;

    const rows = [
      ["Environment", "Indicator", "Label", "Page Views"],
      [data.environment, "Total", "All time", String(data.totalViews)],
      [data.environment, "Total", "Last 30 days", String(data.last30Days)],
      ...daily.map(item => [
        data.environment,
        "Daily traffic",
        item.date,
        String(item.views)
      ]),
      ...rankedPages.map(item => [
        data.environment,
        "Page performance",
        pageName(item.page),
        String(item.views)
      ])
    ];

    const quote = (value: string) => {
      const safe = /^[\s]*[=+\-@]/.test(value)
        ? "'" + value
        : value;

      return '"' + safe.replace(/"/g, '""') + '"';
    };

    const csv = rows
      .map(row => row.map(quote).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `datacop-traffic-${data.environment}-${today}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const cards = [
    {
      title: "Total Page Views",
      value: data?.totalViews || 0,
      icon: Eye
    },
    {
      title: "Last 30 Days",
      value: data?.last30Days || 0,
      icon: CalendarDays
    },
    {
      title: "Today's Page Views",
      value: todayViews,
      icon: Globe
    },
    {
      title: "Average Daily Views",
      value: ((data?.last30Days || 0) / 30).toFixed(1),
      icon: TrendingUp
    }
  ];

  return (
    <section className="mt-10 space-y-6 border-t pt-8">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <BarChart3 className="text-primary" />
            Website Traffic Analytics
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Monitor website reach, page performance
            and knowledge dissemination.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            disabled={loading}
            onClick={() => setRevision(value => value + 1)}
            className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-50"
          >
            <RefreshCw className="mr-2 inline" size={16} />
            Refresh
          </button>

          <button
            disabled={!data || loading || !!error}
            onClick={exportCSV}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            <Download className="mr-2 inline" size={16} />
            Export Traffic CSV
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border bg-card p-10 text-center">
          Loading website traffic...
        </div>
      ) : data && !error ? (
        <>
          <div className="rounded-lg border bg-card p-4 text-sm">
            <strong>Data environment:</strong>{" "}
            {data.environment === "production"
              ? "Production website"
              : "Development — local testing only"}
          </div>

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
                  {item.value.toLocaleString()}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h3 className="text-lg font-bold">
              Daily Website Traffic
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Page views during the last 30 calendar days
            </p>

            <div className="mt-6 flex justify-between text-xs text-muted-foreground">
              <span>Maximum daily views: {maxViews === 1 && !daily.some(d => d.views) ? 0 : maxViews}</span>
            </div>

            <div
              role="img"
              aria-label="Daily page views over the last 30 days. Exact values are available below."
              className="mt-3 flex h-52 items-end gap-1 border-b"
            >
              {daily.map(item => (
                <div
                  key={item.date}
                  className="flex h-full min-w-0 flex-1 items-end"
                  title={`${item.date}: ${item.views} views`}
                >
                  <div
                    className="w-full rounded-t bg-primary transition-all hover:opacity-70"
                    style={{
                      height: `${item.views / maxViews * 100}%`
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-between text-xs text-muted-foreground">
              <span>{daily[0].date}</span>
              <span>{daily[14].date}</span>
              <span>{today}</span>
            </div>

            <details className="mt-5 text-sm">
              <summary className="cursor-pointer font-semibold">
                View daily traffic figures
              </summary>

              <table className="mt-3 w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="p-2">Date (UTC)</th>
                    <th className="p-2 text-right">Views</th>
                  </tr>
                </thead>

                <tbody>
                  {daily.map(item => (
                    <tr key={item.date} className="border-b">
                      <td className="p-2">{item.date}</td>
                      <td className="p-2 text-right">
                        {item.views.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">

            <article className="rounded-xl border bg-card p-6">
              <TrendingUp className="mb-4 text-primary" size={28} />

              <p className="text-sm text-muted-foreground">
                Most Visited Page — Last 30 Days
              </p>

              <h3 className="mt-3 break-words text-2xl font-bold">
                {topPage
                  ? pageName(topPage.page)
                  : "No traffic recorded"}
              </h3>

              <p className="mt-3 text-lg font-semibold text-primary">
                {topPage?.views.toLocaleString() || 0} views
              </p>
            </article>

            <article className="rounded-xl border bg-card p-6 lg:col-span-2">

              <h3 className="mb-5 text-lg font-bold">
                Page Performance Ranking
              </h3>

              {!rankedPages.length && (
                <p className="text-muted-foreground">
                  No page views recorded yet.
                </p>
              )}

              <div className="space-y-5">
                {rankedPages.map((item, index) => (
                  <div key={item.page}>

                    <div className="mb-2 flex justify-between gap-3 text-sm">
                      <span>
                        {index + 1}. {pageName(item.page)}
                      </span>

                      <strong>
                        {item.views.toLocaleString()}
                      </strong>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{
                          width: `${item.views / Math.max(1, topPage?.views || 0) * 100}%`
                        }}
                      />
                    </div>

                  </div>
                ))}
              </div>

            </article>

          </div>

          <div className="rounded-xl border bg-card p-5 text-sm text-muted-foreground">
            <strong>Data interpretation</strong>

            <p className="mt-2">
              Statistics represent recorded page views,
              not unique visitors. Development and production
              traffic are reported separately.
            </p>

            <p className="mt-2">
              Last refreshed: {
                new Date(data.generatedAt).toLocaleString()
              }
            </p>
          </div>
        </>
      ) : null}
    </section>
  );
}
