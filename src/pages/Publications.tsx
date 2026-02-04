import { useState } from "react";
import { FileText } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import PublicationCard from "@/components/ui/PublicationCard";
import { publications } from "@/data/publications";
import bulletinCover from "@/assets/bulletin-cover.jpg";

const Publications = () => {
  const [filter, setFilter] = useState<string>("all");
  
  const types = ["all", ...new Set(publications.map((p) => p.type))];
  
  const filteredPublications = filter === "all" 
    ? publications 
    : publications.filter((p) => p.type === filter);

  const bulletins = publications.filter((p) => p.type === "Bulletin");

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Publications
              </h1>
              <p className="text-lg text-muted-foreground">
                Data Analytics Bulletins, reports, briefs, and guides documenting our work on 
                institutionalizing routine health data analysis and use.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={bulletinCover} 
                alt="Data Analytics Bulletin cover" 
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bulletins */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="Data Analytics Bulletins"
            subtitle="Our flagship publications documenting progress and lessons across participating countries."
            className="mb-8"
          />
          <div className="grid md:grid-cols-2 gap-6">
            {bulletins.map((pub) => (
              <div key={pub.id} className="bg-card border rounded-xl p-6 flex items-start gap-4">
                <div className="w-16 h-20 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gold/20 text-foreground">
                    {pub.type}
                  </span>
                  <h3 className="font-semibold text-foreground mt-2 mb-2">{pub.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{pub.summary}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground">{pub.date}</span>
                    {pub.downloadUrl && (
                      <a
                        href={pub.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Download PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Publications */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <SectionHeader title="All Publications" />
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filter === type
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {type === "all" ? "All" : type}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredPublications.map((pub) => (
              <PublicationCard
                key={pub.id}
                title={pub.title}
                summary={pub.summary}
                date={pub.date}
                type={pub.type}
                downloadUrl={pub.downloadUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Publications;
