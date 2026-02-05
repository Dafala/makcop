import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

const FeatureCard = ({ icon: Icon, title, description, className }: FeatureCardProps) => {
  return (
    <div className={cn(
      "p-6 rounded-lg border bg-card hover:shadow-md transition-shadow",
      className
    )}>
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-maroon/10 to-navy/10 flex items-center justify-center mb-4">
        <Icon className="h-6 w-6 text-maroon" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
};

export default FeatureCard;
