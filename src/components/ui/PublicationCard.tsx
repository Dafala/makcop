import { FileText, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PublicationCardProps {
  title: string;
  summary: string;
  date: string;
  type?: string;
  downloadUrl?: string;
  className?: string;
}

const PublicationCard = ({ title, summary, date, type = "Report", downloadUrl, className }: PublicationCardProps) => {
  return (
    <div className={cn(
      "p-6 rounded-lg border bg-card hover:shadow-md transition-shadow",
      className
    )}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
          <FileText className="h-6 w-6 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {type}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {date}
            </span>
          </div>
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{summary}</p>
          {downloadUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublicationCard;
