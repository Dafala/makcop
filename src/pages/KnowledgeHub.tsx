import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Quote, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import { knowledgeThemes, institutionalizationDefinition, keyLessons, dataTypes } from "@/data/knowledge";
import decisionRoomsModel from "@/assets/decision-rooms-model.png";
import drAlegana from "@/assets/dr-alegana.jpg";
import decisionRoomsHero from "@/assets/decision-rooms-hero.png";

const KnowledgeHub = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Knowledge Hub
              </h1>
              <p className="text-lg text-muted-foreground">
                Curated articles, briefs, and guidance on institutionalizing routine health data analysis and use—organized 
                by theme to support your learning journey.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={decisionRoomsHero} 
                alt="Decision Rooms Model for Routine Data Use" 
                className="w-full h-64 object-contain rounded-xl shadow-lg bg-white p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Definition Card */}
      <section className="py-12">
        <div className="container-section">
          <div className="bg-accent text-accent-foreground rounded-xl p-8 md:p-10">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="lg:w-32 shrink-0 hidden lg:block">
                <img 
                  src={drAlegana} 
                  alt="Dr. Victor Alegana" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-accent-foreground/20"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold mb-4">{institutionalizationDefinition.term}</h2>
                <p className="text-accent-foreground/90 text-lg leading-relaxed mb-4">
                  "{institutionalizationDefinition.definition}"
                </p>
                <p className="text-accent-foreground/80 mb-4">
                  {institutionalizationDefinition.additionalContext}
                </p>
                <div className="text-sm text-accent-foreground/70">
                  — {institutionalizationDefinition.source}
                </div>
              </div>
              <div className="shrink-0 hidden md:block">
                <img 
                  src={decisionRoomsModel} 
                  alt="Decision Rooms Model for Routine Data Use" 
                  className="w-48 h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Lessons */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="Eight Key Lessons from the Community"
            subtitle="Strategic insights from country experiences, expert reflections, and panel discussions."
            centered
            className="mb-12"
          />
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {keyLessons.map((lesson, index) => (
              <div key={lesson.id} className="flex items-start gap-4 p-6 bg-card border rounded-lg">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="font-semibold text-primary">{index + 1}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{lesson.title}</h3>
                  <p className="text-sm text-muted-foreground">{lesson.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Data Matter */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              title="What Data Matter?"
              subtitle="Effective decision-making draws on multiple data sources."
              centered
              className="mb-8"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dataTypes.map((dataType, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-card border rounded-lg">
                  <Lightbulb className="h-5 w-5 text-gold shrink-0" />
                  <span className="text-sm text-foreground">{dataType}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-muted-foreground mt-8">
              The greatest value of routine data lies at <strong>district level</strong>, where decisions directly 
              affect service delivery and community outcomes.
            </p>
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
