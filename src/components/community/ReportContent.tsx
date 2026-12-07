import { useState } from "react";
import { Flag } from "lucide-react";

type Props = {
  topicId: string | number;
  replyId?: string | number;
};

export default function ReportContent({ topicId, replyId }: Props) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch(
        "/api/community/discussions/reports",
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topicId,
            replyId: replyId ?? null,
            reason,
            details
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Report failed.");
      }

      setMessage(data.message);
      setSubmitted(true);
      setOpen(false);
      setDetails("");
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-3">
      {!submitted && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-red-600"
        >
          <Flag size={15} />
          {replyId ? "Report Reply" : "Report Discussion"}
        </button>
      )}

      {message && (
        <p role="status" className="mt-2 text-sm">{message}</p>
      )}

      {open && (
        <form
          onSubmit={submit}
          className="mt-3 space-y-3 rounded-xl border bg-card p-4"
        >
          <h3 className="font-semibold">Report Content</h3>

          <select
            required
            aria-label="Reason for reporting"
            value={reason}
            onChange={e => setReason(e.target.value)}
            className="w-full rounded-lg border bg-background p-3"
          >
            <option value="">Select reason</option>
            <option value="privacy">Confidential patient information</option>
            <option value="misinformation">Health misinformation</option>
            <option value="research_ethics">Research ethics violation</option>
            <option value="harassment">Harassment or inappropriate conduct</option>
            <option value="spam">Spam</option>
            <option value="other">Other concerns</option>
          </select>

          <textarea
            rows={3}
            maxLength={1000}
            value={details}
            onChange={e => setDetails(e.target.value)}
            placeholder="Additional information (optional)"
            className="w-full rounded-lg border bg-background p-3"
          />

          <p className="text-xs text-muted-foreground">
            Reports are reviewed confidentially by administrators.
            Do not include patient identifiers or sensitive records.
          </p>

          <button
            disabled={busy}
            className="rounded-lg bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
          >
            {busy ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      )}
    </div>
  );
}
