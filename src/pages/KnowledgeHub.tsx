import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import { knowledgeThemes, institutionalizationDefinition } from "@/data/knowledge";
import knowledgeImage from "@/assets/knowledge-data.jpg";

const KnowledgeHub = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Knowledge Hub
            </h1>
            <p className="text-lg text-muted-foreground">
              Curated articles, briefs, and guidance on routine health data analysis and use—organized by 
              theme to support your learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* Definition Card */}
      <section className="py-12">
        <div className="container-section">
          <div className="bg-accent text-accent-foreground rounded-xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-xl font-semibold mb-4">{institutionalizationDefinition.term}</h2>
              <p className="text-accent-foreground/90 text-lg leading-relaxed">
                {institutionalizationDefinition.definition}
              </p>
            </div>
            <div className="shrink-0">
              <img 
                src={knowledgeImage} 
                alt="Data analytics visualization" 
                className="w-48 h-48 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="Explore by Theme"
            subtitle="Dive into our curated content organized around key topics in health data institutionalization."
            centered
            className="mb-12"
          />
          
          <div className="space-y-12">
            {knowledgeThemes.map((theme) => {
              const Icon = theme.icon;
              return (
                <div key={theme.id} className="bg-card border rounded-xl p-6 md:p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{theme.title}</h3>
                      <p className="text-muted-foreground mt-1">{theme.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {theme.articles.map((article) => (
                      <div
                        key={article.id}
                        className="p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer"
                      >
                        <h4 className="font-medium text-foreground mb-2 line-clamp-2">
                          {article.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {article.summary}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {article.readTime}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section text-center">
          <div className="max-w-2xl mx-auto">
            <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Have Knowledge to Share?
            </h2>
            <p className="text-muted-foreground mb-6">
              The Knowledge Hub grows through community contributions. If you have experiences, case studies, 
              or guidance that could benefit others, we'd love to hear from you.
            </p>
            <Button asChild>
              <Link to="/contact">
                Contribute to the Knowledge Hub
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default KnowledgeHub;
