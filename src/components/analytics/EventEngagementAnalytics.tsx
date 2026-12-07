import { useEffect, useState } from "react";
import {
  CalendarDays, Video, PlayCircle,
  ClipboardList, Download, ExternalLink,
  BarChart3, RefreshCw
} from "lucide-react";

const indicators = [
  {
    key: "webinar_registration_page",
    label: "Webinar Registration Page Clicks",
    icon: CalendarDays
  },
  {
    key: "webinar_registration_click",
    label: "Registration Form Clicks",
    icon: CalendarDays
  },
  {
    key: "zoom_click",
    label: "Zoom Meeting Clicks",
    icon: Video
  },
  {
    key: "knowledge_video_click",
    label: "Knowledge Hub Video Clicks",
    icon: PlayCircle
  },
  {
    key: "survey_click",
    label: "Survey Form Clicks",
    icon: ClipboardList
  },
  {
    key: "resource_download",
    label: "Resource Download Clicks",
    icon: Download
  },
  {
    key: "external_resource_click",
    label: "External Resource Clicks",
    icon: ExternalLink
  }
];

type Metric = {
  eventType: string;
  total: number;
};

type Engagement = {
  environment: string;
  generatedAt: string;
  totals: Metric[];
  recent: Metric[];
  daily: (Metric & { date: string })[];
};

export default function EventEngagementAnalytics() {
  const [data, setData] = useState<Engagement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");

    fetch("/api/community/admin/engagement", {
      credentials: "include",
      signal: controller.signal
    })
      .then(async response => {
        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to load engagement."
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

  function count(rows: Metric[], key: string) {
    return rows.find(row =>
      row.eventType === key
    )?.total || 0;
  }

  function exportCSV() {
    if (!data || error) return;

    const rows = [
      ["Environment", "Indicator", "All Time", "Last 30 Days"],
      ...indicators.map(item => [
        data.environment,
        item.label,
        count(data.totals, item.key),
        count(data.recent, item.key)
      ])
    ];

    const csv = rows.map(row =>
      row.map(value =>
        '"' + String(value).replace(/"/g, '""') + '"'
      ).join(",")
    ).join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "datacop-event-engagement.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="mt-10 space-y-6 border-t pt-8">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <BarChart3 className="text-primary" />
            Event and Knowledge Engagement
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Monitor engagement with webinars, surveys,
            videos and professional resources.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            disabled={loading}
            onClick={() => setRevision(value => value + 1)}
            className="rounded-lg border px-4 py-2 text-sm font-semibold"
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
            Export CSV
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border bg-card p-8 text-center">
          Loading engagement statistics...
        </div>
      ) : data && !error ? (
        <>
          <p className="text-sm text-muted-foreground">
            Environment: {data.environment}
          </p>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {indicators.map(item => (
              <article
                key={item.key}
                className="rounded-xl border bg-card p-5"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                  <item.icon size={24} />
                </div>

                <p className="text-sm font-medium">
                  {item.label}
                </p>

                <p className="mt-2 text-3xl font-bold">
                  {count(data.recent, item.key).toLocaleString()}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Last 30 days
                </p>

                <p className="mt-4 text-sm text-muted-foreground">
                  All time: {
                    count(data.totals, item.key).toLocaleString()
                  }
                </p>
              </article>
            ))}

          </div>

          <div className="rounded-xl border bg-card p-5 text-sm text-muted-foreground">
            <strong>Indicator interpretation</strong>

            <p className="mt-2">
              These statistics measure recorded clicks,
              not confirmed attendance, completed
              registrations or completed surveys.
            </p>

            <p className="mt-2">
              Last updated: {
                new Date(data.generatedAt).toLocaleString()
              }
            </p>
          </div>
        </>
      ) : null}

    </section>
  );
}
