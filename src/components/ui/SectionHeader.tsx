import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

const SectionHeader = ({ title, subtitle, centered = false, className }: SectionHeaderProps) => {
  return (
    <div className={cn(centered && "text-center", className)}>
      <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3 relative inline-block">
        {title}
        <span className="absolute -bottom-1 left-0 w-16 h-1 bg-gradient-to-r from-maroon via-gold to-navy rounded-full"></span>
      </h2>
      {subtitle && (
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
