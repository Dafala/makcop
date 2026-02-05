import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Quote, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { knowledgeThemes, institutionalizationDefinition, keyLessons, dataTypes } from "@/data/knowledge";
import decisionRoomsModel from "@/assets/decision-rooms-model.png";
import drAlegana from "@/assets/dr-alegana.jpg";
import decisionRoomsHero from "@/assets/decision-rooms-hero.png";

const KnowledgeHub = () => {
  return (
    <div className="bg-background">
      {/* Editorial Hero */}
      <section className="border-b">
        <div className="container-section">
          <div className="py-8 border-b">
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Health Data Analytics Community of Practice
            </span>
          </div>
          
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Left Column - Title */}
            <div className="lg:col-span-7 py-16 lg:py-24 lg:pr-16 lg:border-r">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-foreground leading-[1.1] mb-8">
                Knowledge
                <span className="block font-serif italic text-maroon">Hub</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl font-light">
                Curated articles, briefs, and guidance on institutionalizing routine health data analysis and use.
              </p>
            </div>
            
            {/* Right Column - Featured Image */}
            <div className="lg:col-span-5 py-16 lg:py-24 lg:pl-16 flex items-center justify-center">
              <img 
                src={decisionRoomsHero} 
                alt="Decision Rooms Model" 
                className="w-full max-w-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section - Editorial Style */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container-section">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-12 gap-8 items-start">
              {/* Author Photo */}
              <div className="md:col-span-3">
                <div className="sticky top-24">
                  <img 
                    src={drAlegana} 
                    alt="Dr. Victor Alegana" 
                    className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="mt-4 space-y-1">
                    <p className="text-sm font-medium text-foreground">Dr. Victor Alegana</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Lead Spatial Epidemiologist, WHO Africa
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Quote Content */}
              <div className="md:col-span-9 md:pl-8 md:border-l">
                <Quote className="h-12 w-12 text-maroon/20 mb-6" />
                <h2 className="text-2xl md:text-3xl font-light text-foreground mb-6 leading-relaxed">
                  {institutionalizationDefinition.term}
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 font-serif italic">
                  "{institutionalizationDefinition.definition}"
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {institutionalizationDefinition.additionalContext}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Lessons - Magazine Grid */}
      <section className="py-20 md:py-28 border-b">
        <div className="container-section">
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-16">
            <Minus className="h-8 w-px bg-maroon" />
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-maroon block mb-2">
                Strategic Insights
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-foreground">
                Eight Key Lessons
              </h2>
            </div>
          </div>
          
          {/* Two Column Editorial Layout */}
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            {keyLessons.map((lesson, index) => (
              <article key={lesson.id} className="group">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-6xl font-extralight text-muted-foreground/30 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 border-t border-border pt-4">
                    <h3 className="text-lg font-medium text-foreground group-hover:text-maroon transition-colors leading-snug">
                      {lesson.title}
                    </h3>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed pl-20">
                  {lesson.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Data Types - Minimal List */}
      <section className="py-20 md:py-28 bg-accent text-accent-foreground">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-gold block mb-6">
                Data Sources
              </span>
              <h2 className="text-3xl md:text-4xl font-light mb-6 leading-tight">
                What Data Matter?
              </h2>
              <p className="text-accent-foreground/70 leading-relaxed text-lg">
                Effective decision-making draws on multiple data sources. The greatest value of routine data lies at 
                <strong className="text-accent-foreground"> district level</strong>, where decisions directly affect service delivery.
              </p>
            </div>
            
            <div className="space-y-0">
              {dataTypes.map((dataType, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-6 py-5 border-b border-accent-foreground/10 group cursor-pointer"
                >
                  <span className="text-sm text-gold font-mono">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg text-accent-foreground group-hover:text-gold transition-colors">
                    {dataType}
                  </span>
                  <ArrowRight className="h-4 w-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-gold" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Themes - Editorial Cards */}
      <section className="py-20 md:py-28">
        <div className="container-section">
          {/* Section Header */}
          <div className="flex items-end justify-between mb-16 pb-8 border-b">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-maroon block mb-2">
                Learning Paths
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-foreground">
                Explore by Theme
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-right hidden md:block">
              Dive into curated content organized around key topics in health data institutionalization.
            </p>
          </div>
          
          {/* Theme Grid */}
          <div className="space-y-0">
            {knowledgeThemes.map((theme, idx) => {
              const Icon = theme.icon;
              return (
                <article 
                  key={theme.id}
                  className="group grid md:grid-cols-12 gap-8 py-12 border-b hover:bg-muted/30 transition-colors -mx-8 px-8"
                >
                  {/* Number & Icon */}
                  <div className="md:col-span-1 flex items-start gap-4">
                    <span className="text-4xl font-extralight text-muted-foreground/30 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  
                  {/* Title & Description */}
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="h-5 w-5 text-maroon" />
                      <h3 className="text-xl font-medium text-foreground group-hover:text-maroon transition-colors">
                        {theme.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {theme.description}
                    </p>
                  </div>
                  
                  {/* Articles */}
                  <div className="md:col-span-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {theme.articles.map((article) => (
                      <div
                        key={article.id}
                        className="group/article cursor-pointer"
                      >
                        <h4 className="text-sm font-medium text-foreground mb-2 group-hover/article:text-maroon transition-colors leading-snug">
                          {article.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {article.readTime}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Decision Rooms Model */}
      <section className="py-20 md:py-28 bg-muted/30 border-y">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-maroon block mb-6">
                Framework
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-foreground mb-6 leading-tight">
                Decision Rooms Model
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                A conceptual framework for understanding how routine data flows through different decision-making 
                spaces—from data generation at facility level to strategic planning at national level.
              </p>
              <Button variant="outline" className="rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="flex justify-center">
              <img 
                src={decisionRoomsModel} 
                alt="Decision Rooms Model" 
                className="w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Minimal Editorial */}
      <section className="py-20 md:py-28">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <BookOpen className="h-10 w-10 text-maroon mx-auto mb-8" />
            <h2 className="text-3xl md:text-4xl font-light text-foreground mb-6">
              Have Knowledge to Share?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              The Knowledge Hub grows through community contributions. If you have experiences, case studies, 
              or guidance that could benefit others, we'd love to hear from you.
            </p>
            <Button size="lg" className="rounded-none bg-maroon hover:bg-maroon-light text-primary-foreground px-12" asChild>
              <Link to="/contact">
                Contribute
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
