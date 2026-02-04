import { Calendar, Clock, MapPin, Users, Video, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EventCardProps {
  title: string;
  date: string;
  time?: string;
  location?: string;
  type: "upcoming" | "past";
  participants?: number;
  countries?: number;
  recordingUrl?: string;
  slidesUrl?: string;
  registrationUrl?: string;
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
  slidesUrl,
  registrationUrl,
  className,
}: EventCardProps) => {
  return (
    <div className={cn(
      "p-6 rounded-lg border bg-card hover:shadow-md transition-shadow",
      type === "upcoming" && "border-gold/50 bg-gold/5",
      className
    )}>
      {type === "upcoming" && (
        <span className="inline-block text-xs font-medium px-2 py-1 rounded-full bg-gold text-foreground mb-3">
          Upcoming Event
        </span>
      )}
      
      <h3 className="font-semibold text-foreground mb-3">{title}</h3>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          {date}
        </div>
        {time && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {time}
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          {location}
        </div>
        {(participants || countries) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            {participants && `${participants} participants`}
            {participants && countries && " • "}
            {countries && `${countries} countries`}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {type === "upcoming" && registrationUrl && (
          <Button size="sm" asChild>
            <a href={registrationUrl} target="_blank" rel="noopener noreferrer">
              Register Now
              <ExternalLink className="h-4 w-4 ml-1" />
            </a>
          </Button>
        )}
        {type === "past" && recordingUrl && (
          <Button variant="outline" size="sm" asChild>
            <a href={recordingUrl} target="_blank" rel="noopener noreferrer">
              <Video className="h-4 w-4 mr-1" />
              Watch Recording
            </a>
          </Button>
        )}
        {type === "past" && slidesUrl && (
          <Button variant="outline" size="sm" asChild>
            <a href={slidesUrl} target="_blank" rel="noopener noreferrer">
              View Slides
            </a>
          </Button>
        )}
      </div>
    </div>
  );
};

export default EventCard;
