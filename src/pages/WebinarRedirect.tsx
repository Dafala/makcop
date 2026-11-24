import { useEffect } from "react";
import { ExternalLink, CalendarDays, Clock3, Video } from "lucide-react";
import maksphLogo from "@/assets/maksph-logo-new.png";
import { events } from "@/data/events";

const ZOOM_REGISTRATION_URL =
  "https://us06web.zoom.us/meeting/register/8QmfpB0qTYSAuRALJ5-FPg";

const webinar = events.find((event) => event.id === "webinar-q4-2026");

export default function WebinarRedirect() {
  useEffect(() => {
    const redirectTimer = window.setTimeout(() => {
      window.location.replace(ZOOM_REGISTRATION_URL);
    }, 2500);

    return () => window.clearTimeout(redirectTimer);
  }, []);

  return (
    <main className="min-h-screen bg-background py-14 md:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="border-b border-border bg-secondary px-6 py-5 md:px-10">
            <img
              src={maksphLogo}
              alt="Makerere University School of Public Health"
              className="h-16 w-auto max-w-full object-contain"
            />
          </div>

          <div className="px-6 py-10 md:px-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              DataCoP Q4 2026 Webinar
            </p>
            <h1 className="text-2xl font-bold leading-snug text-foreground md:text-3xl">
              {webinar?.title ?? "DataCoP Q4 2026 Webinar"}
            </h1>

            <p className="mt-5 text-sm font-semibold text-primary">
              Rescheduled webinar — updated date and time
            </p>

            <div className="mt-5 space-y-3 text-sm text-foreground">
              <p className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{webinar?.date}</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{webinar?.time}</span>
              </p>
              <p className="flex items-center gap-3">
                <Video className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{webinar?.location}</span>
              </p>
            </div>

            <div className="mt-8 rounded-xl bg-secondary p-5">
              <p className="mb-4 text-sm text-muted-foreground" role="status">
                Redirecting to the Zoom registration page…
              </p>
              <a
                href={ZOOM_REGISTRATION_URL}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Continue to registration <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-muted-foreground">
                If the automatic redirect does not work, use the button above.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
