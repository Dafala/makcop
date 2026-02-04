import { LucideIcon, ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ResourceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  category: string;
  url?: string;
  downloadable?: boolean;
  className?: string;
}

const ResourceCard = ({
  icon: Icon,
  title,
  description,
  category,
  url,
  downloadable = false,
  className,
}: ResourceCardProps) => {
  return (
    <div className={cn(
      "p-6 rounded-lg border bg-card hover:shadow-md transition-shadow",
      className
    )}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
          <Icon className="h-5 w-5 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {category}
          </span>
          <h3 className="font-semibold text-foreground mt-1 mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4">{description}</p>
          {url && (
            <Button variant="outline" size="sm" asChild>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {downloadable ? (
                  <>
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </>
                ) : (
                  <>
                    Visit Resource
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </>
                )}
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
