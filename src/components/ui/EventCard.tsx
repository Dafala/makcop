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
  type:
    | "slides"
    | "report"
    | "brief"
    | "tool"
    | "poster"
    | "programme"
    | "other";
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
  const resourceMaterials = materials.filter(
    (material) => material.type !== "poster"
  );

  return (
    <div
      className={cn(
        "p-6 rounded-lg border bg-card hover:shadow-md transition-shadow",
        type === "upcoming" && "border-gold/50 bg-gold/5",
        className
      )}
    >
      {type === "upcoming" && (
        <span className="inline-block text-xs font-medium px-2 py-1 rounded-full bg-gold text-foreground mb-3">
          Upcoming Event
        </span>
      )}

      <h3 className="font-semibold text-foreground mb-3">
        {title}
      </h3>

      <div className="space-y-2 mb-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{date}</span>
        </div>

        {time && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{time}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{location}</span>
        </div>

        {(participants || countries) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>
              {participants && `${participants} participants`}
              {participants && countries && " • "}
              {countries && `${countries} countries`}
            </span>
          </div>
        )}
      </div>

      {type === "upcoming" && (
        <div className="flex flex-wrap gap-2">
          {surveyUrl && surveyUrl !== "#" && (
            <Button size="sm" asChild>
              <a
                href={surveyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ClipboardList className="h-4 w-4 mr-2" />
                Take Survey
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          )}

          {!surveyUrl &&
            registrationUrl &&
            registrationUrl !== "#" && (
              <Button size="sm" asChild>
                <a
                  href={registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register Now
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </Button>
            )}
        </div>
      )}

      {type === "past" && (
        <>
          <div className="flex flex-wrap gap-2">
            {surveyUrl && surveyUrl !== "#" && (
              <Button size="sm" asChild>
                <a
                  href={surveyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ClipboardList className="h-4 w-4 mr-2" />
                  Take Survey
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </Button>
            )}

            {recordingUrl && recordingUrl !== "#" && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={recordingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Video className="h-4 w-4 mr-2" />
                  Watch Recording
                </a>
              </Button>
            )}

            {posterUrl && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={posterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image className="h-4 w-4 mr-2" />
                  View Poster
                </a>
              </Button>
            )}
          </div>

          {resourceMaterials.length > 0 && (
            <div className="mt-5 pt-5 border-t">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="h-4 w-4 text-primary" />
                <h4 className="text-sm font-semibold text-foreground">
                  Resources & Outputs
                </h4>
              </div>

              <div className="space-y-2">
                {resourceMaterials.map((material, index) => (
                  <a
                    key={`${material.title}-${index}`}
                    href={material.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                      {material.title}
                    </span>

                    <Download className="h-4 w-4 text-primary shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EventCard;
