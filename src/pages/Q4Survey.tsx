import { ClipboardList } from "lucide-react";

const EMBED_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSctde7BekhQDLtFUOpAVHMRvzmCMpb6U_I4NYjgtaIrQSxV0g/viewform?embedded=true";

export default function Q4Survey() {
  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 text-center">
          <ClipboardList
            className="mx-auto mb-4 h-10 w-10 text-primary"
            aria-hidden="true"
          />
          <p className="mb-3 font-semibold text-primary">
            Health Data Analytics Community of Practice
          </p>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Q4 2026 Webinar Evaluation Survey
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Closing the Data Use Cycle: From Data Generation to Decisions,
            Action and Learning
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            3 December 2026 | 2:00 PM – 4:00 PM EAT
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Please complete the evaluation form below. Your feedback will help
            strengthen future DataCoP learning activities.
          </p>
        </header>

        <section className="overflow-hidden rounded-xl border bg-card">
          <div className="bg-primary px-6 py-4">
            <h2 className="font-semibold text-primary-foreground">
              Q4 Webinar Feedback Form
            </h2>
          </div>
          <iframe
            src={EMBED_URL}
            title="DataCoP Q4 Webinar Evaluation Survey"
            width="100%"
            height="1800"
            className="w-full border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </section>
      </div>
    </main>
  );
}
