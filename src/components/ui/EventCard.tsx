import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Video,
  ExternalLink,
  Image,
  FileText,
  Download,
  ClipboardList,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EventMaterial {
  title: string;
  type: "slides" | "report" | "brief" | "tool" | "poster" | "programme" | "other";
  url: string;
}

interface EventCardProps {
  title: string;
  date: string;
  time?: string;
  location?: string;
  type: "upcoming" | "past";
  participants?: number;
  countries?: number;
  recordingUrl?: string;
  posterUrl?: string;
  materials?: EventMaterial[];
  registrationUrl?: string;
  surveyUrl?: string;
  className?: string;
}

const EventCard = ({
  title,
  date,
  time,
  location = "Virtual",
  type,
  participants,
  countries,
  recordingUrl,
  posterUrl,
  materials = [],
  registrationUrl,
  surveyUrl,
  className,
}: EventCardProps) => {
  const resourceMaterials = materials.filter((item) => item.type !== "poster");
  const upcomingPoster = type === "upcoming" && !!posterUrl;

  return (
    <article
      className={cn(
        "rounded-lg border bg-card p-5 transition-shadow hover:shadow-md md:p-6",
        type === "upcoming" && "border-gold/50 bg-gold/5",
        className
      )}
    >
      {type === "upcoming" && (
        <span className="mb-4 inline-block rounded-full bg-gold px-3 py-1 text-xs font-medium text-foreground">
          Upcoming Event
        </span>
      )}

      {/* On wider screens, put the poster and event details on the same row. */}
      <div
        className={cn(
          "mb-5",
          upcomingPoster && "grid items-start gap-5 sm:grid-cols-[minmax(0,175px)_minmax(0,1fr)]"
        )}
      >
        {upcomingPoster && (
          <a
            href={posterUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View full poster for ${title}`}
            className="block self-start"
          >
            <img
              src={posterUrl}
              alt={`Official webinar poster: ${title}`}
              loading="lazy"
              className="h-auto max-h-[280px] w-full rounded-lg border border-border object-contain"
            />
          </a>
        )}

        <div className="min-w-0">
          <h3 className="mb-3 font-semibold leading-snug text-foreground">
            {title}
          </h3>

          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="flex items-start gap-2">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{date}</span>
            </p>
            {time && (
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{time}</span>
              </p>
            )}
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{location}</span>
            </p>
            {(participants || countries) && (
              <p className="flex items-start gap-2">
                <Users className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {participants && `${participants} participants`}
                  {participants && countries && " • "}
                  {countries && `${countries} countries`}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Both actions are visible; they share one row when there is room. */}
      {type === "upcoming" && (
        <div className="flex flex-wrap items-center gap-2">
          {registrationUrl && registrationUrl !== "#" && (
            <Button size="sm" asChild>
              <a href={registrationUrl} target="_blank" rel="noopener noreferrer">
                Register Now <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          {surveyUrl && surveyUrl !== "#" && (
            <Button size="sm" variant="outline" asChild>
              <a href={surveyUrl} target="_blank" rel="noopener noreferrer">
                <ClipboardList className="mr-2 h-4 w-4" /> Take Survey
              </a>
            </Button>
          )}
          {posterUrl && (
            <Button size="sm" variant="outline" asChild>
              <a href={posterUrl} target="_blank" rel="noopener noreferrer">
                <Image className="mr-2 h-4 w-4" /> View Poster
              </a>
            </Button>
          )}
        </div>
      )}

      {type === "past" && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {surveyUrl && surveyUrl !== "#" && (
              <Button size="sm" asChild>
                <a href={surveyUrl} target="_blank" rel="noopener noreferrer">
                  <ClipboardList className="mr-2 h-4 w-4" /> Take Survey
                </a>
              </Button>
            )}
            {recordingUrl && recordingUrl !== "#" && (
              <Button size="sm" variant="outline" asChild>
                <a href={recordingUrl} target="_blank" rel="noopener noreferrer">
                  <Video className="mr-2 h-4 w-4" /> Watch Recording
                </a>
              </Button>
            )}
            {posterUrl && (
              <Button size="sm" variant="outline" asChild>
                <a href={posterUrl} target="_blank" rel="noopener noreferrer">
                  <Image className="mr-2 h-4 w-4" /> View Poster
                </a>
              </Button>
            )}
          </div>
          {resourceMaterials.length > 0 && (
            <div className="mt-5 border-t pt-5">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <FileText className="h-4 w-4 text-primary" /> Resources &amp; Outputs
              </h4>
              <div className="space-y-2">
                {resourceMaterials.map((item, index) => (
                  <a
                    key={`${item.title}-${index}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm text-foreground hover:bg-secondary"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                      {item.title}
                    </span>
                    <Download className="h-4 w-4 shrink-0 text-primary" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </article>
  );
};

export default EventCard;
