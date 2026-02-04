import { MapPin, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface CountryCardProps {
  country: string;
  flag?: string;
  highlights: string[];
  path?: string;
  className?: string;
}

const CountryCard = ({ country, highlights, path, className }: CountryCardProps) => {
  const content = (
    <div className={cn(
      "p-6 rounded-lg border bg-card hover:shadow-md transition-all group",
      path && "cursor-pointer hover:border-primary/30",
      className
    )}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
          <MapPin className="h-5 w-5 text-gold" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">{country}</h3>
        {path && (
          <ChevronRight className="h-5 w-5 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
        )}
      </div>
      <ul className="space-y-2">
        {highlights.map((highlight, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
            {highlight}
          </li>
        ))}
      </ul>
    </div>
  );

  if (path) {
    return <Link to={path}>{content}</Link>;
  }

  return content;
};

export default CountryCard;
