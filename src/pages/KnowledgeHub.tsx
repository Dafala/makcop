import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Sparkles, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { knowledgeThemes, institutionalizationDefinition, keyLessons, dataTypes } from "@/data/knowledge";
import decisionRoomsModel from "@/assets/decision-rooms-model.png";
import drAlegana from "@/assets/dr-alegana.jpg";
import decisionRoomsHero from "@/assets/decision-rooms-hero.png";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const KnowledgeHub = () => {
  return (
    <div className="bg-background overflow-hidden">
      {/* Hero - Layered & Elegant */}
      <section className="relative min-h-[85vh] flex items-center bg-gradient-to-b from-muted/50 to-background">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-maroon/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        
        <div className="container-section relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-12 bg-maroon" />
                <span className="text-sm font-medium text-maroon uppercase tracking-wider">
                  Learning Resources
                </span>
              </div>
              
              {/* Title */}
              <h1 className="mb-8">
                <span className="block text-5xl md:text-6xl lg:text-7xl font-light text-foreground tracking-tight">
                  Knowledge
                </span>
                <span className="block text-5xl md:text-6xl lg:text-7xl font-serif italic text-maroon mt-2">
                  Hub
                </span>
              </h1>
              
              {/* Description */}
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg mb-10">
                Curated insights on institutionalizing routine health data analysis—organized by theme to guide your learning journey.
              </p>
              
              {/* Quick Stats */}
              <div className="flex gap-12">
                <div>
                  <div className="text-3xl font-serif text-maroon">{knowledgeThemes.length}</div>
                  <div className="text-sm text-muted-foreground">Themes</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-navy">{keyLessons.length}</div>
                  <div className="text-sm text-muted-foreground">Key Lessons</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-gold">15+</div>
                  <div className="text-sm text-muted-foreground">Articles</div>
                </div>
              </div>
            </motion.div>
            
            {/* Hero Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Background Card */}
                <div className="absolute -inset-4 bg-gradient-to-br from-maroon/10 via-transparent to-navy/10 rounded-3xl" />
                
                {/* Main Image Container */}
                <div className="relative bg-white rounded-2xl shadow-2xl shadow-maroon/10 p-8 border">
                  <img 
                    src={decisionRoomsHero} 
                    alt="Decision Rooms Model" 
                    className="w-full"
                  />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-gold" />
                    <div>
                      <div className="text-sm font-medium">Decision Rooms</div>
                      <div className="text-xs text-accent-foreground/70">Framework</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Definition - Elegant Card */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-accent to-navy rounded-3xl" />
            
            {/* Content */}
            <div className="relative p-10 md:p-16">
              <div className="grid lg:grid-cols-12 gap-12 items-center">
                {/* Author */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start gap-6">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-br from-gold to-maroon rounded-full opacity-75 blur-sm" />
                    <img 
                      src={drAlegana} 
                      alt="Dr. Victor Alegana" 
                      className="relative w-24 h-24 rounded-full object-cover ring-2 ring-white/20"
                    />
                  </div>
                  <div className="lg:mt-2">
                    <div className="text-white font-medium">Dr. Victor Alegana</div>
                    <div className="text-white/60 text-sm">Lead Spatial Epidemiologist</div>
                    <div className="text-gold text-sm">WHO Africa</div>
                  </div>
                </div>
                
                {/* Quote */}
                <div className="lg:col-span-6 lg:border-l lg:border-r border-white/10 lg:px-12">
                  <div className="text-gold text-sm font-medium uppercase tracking-wider mb-4">
                    Definition
                  </div>
                  <h2 className="text-2xl md:text-3xl text-white font-light leading-relaxed mb-6">
                    <span className="font-serif italic">"{institutionalizationDefinition.definition}"</span>
                  </h2>
                  <p className="text-white/70 leading-relaxed">
                    {institutionalizationDefinition.additionalContext}
                  </p>
                </div>
                
                {/* Model Image */}
                <div className="lg:col-span-3 flex justify-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <img 
                      src={decisionRoomsModel} 
                      alt="Decision Rooms Model" 
                      className="w-40"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Lessons - Beautiful Cards */}
      <section className="py-24 bg-muted/30">
        <div className="container-section">
          {/* Section Header */}
          <motion.div 
            className="max-w-2xl mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-maroon" />
              <span className="text-sm font-medium text-maroon uppercase tracking-wider">
                Community Insights
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">
              Eight Key <span className="font-serif italic text-maroon">Lessons</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Strategic insights from country experiences, expert reflections, and panel discussions.
            </p>
          </motion.div>
          
          {/* Lessons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyLessons.map((lesson, index) => (
              <motion.article 
                key={lesson.id}
                className="group relative bg-card rounded-2xl p-6 border hover:shadow-xl hover:shadow-maroon/5 transition-all duration-500 hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Number */}
                <div className="text-6xl font-serif text-muted/50 absolute top-4 right-4 group-hover:text-maroon/20 transition-colors">
                  {index + 1}
                </div>
                
                {/* Content */}
                <div className="relative z-10 pt-8">
                  <h3 className="text-lg font-medium text-foreground mb-3 group-hover:text-maroon transition-colors leading-snug">
                    {lesson.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {lesson.description}
                  </p>
                </div>
                
                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-maroon via-gold to-navy scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Data Types - Elegant Split */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-12 bg-navy" />
                <span className="text-sm font-medium text-navy uppercase tracking-wider">
                  Data Sources
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6">
                What Data <span className="font-serif italic text-navy">Matter?</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Effective decision-making draws on multiple data sources. The greatest value lies at 
                <strong className="text-foreground"> district level</strong>, where decisions directly affect service delivery and community outcomes.
              </p>
              
              {/* District Highlight Card */}
              <div className="bg-gradient-to-r from-gold/10 to-gold/5 rounded-xl p-6 border-l-4 border-gold">
                <div className="font-serif text-lg text-foreground italic mb-2">
                  "The greatest value of routine data lies at district level"
                </div>
                <div className="text-sm text-muted-foreground">
                  Where data drives intervention planning, supervision, and resource allocation
                </div>
              </div>
            </motion.div>
            
            {/* Right - Data Types List */}
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {dataTypes.map((dataType, index) => (
                <div 
                  key={index}
                  className="group flex items-center gap-5 p-5 bg-card rounded-xl border hover:border-navy hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy/10 to-maroon/10 flex items-center justify-center group-hover:from-navy group-hover:to-maroon transition-all duration-300">
                    <span className="font-serif text-lg text-navy group-hover:text-white transition-colors">
                      {index + 1}
                    </span>
                  </div>
                  <span className="flex-1 font-medium text-foreground group-hover:text-navy transition-colors">
                    {dataType}
                  </span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-navy group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Themes - Modern Cards */}
      <section className="py-24 bg-muted/30">
        <div className="container-section">
          {/* Section Header */}
          <motion.div 
            className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-12 bg-gold" />
                <span className="text-sm font-medium text-gold uppercase tracking-wider">
                  Learning Paths
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-light text-foreground">
                Explore by <span className="font-serif italic text-gold">Theme</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md md:text-right">
              Dive into curated content organized around key topics in health data institutionalization.
            </p>
          </motion.div>
          
          {/* Theme Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {knowledgeThemes.map((theme, idx) => {
              const Icon = theme.icon;
              const gradients = [
                'from-maroon to-maroon-light',
                'from-navy to-accent',
                'from-gold to-gold-light',
                'from-accent to-navy',
                'from-maroon-light to-gold',
                'from-navy to-maroon'
              ];
              
              return (
                <motion.article 
                  key={theme.id}
                  className="group bg-card rounded-2xl overflow-hidden border hover:shadow-2xl hover:shadow-maroon/10 transition-all duration-500"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {/* Header */}
                  <div className={`bg-gradient-to-br ${gradients[idx % gradients.length]} p-6 relative overflow-hidden`}>
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full" />
                    <div className="absolute -right-3 -bottom-3 w-16 h-16 bg-white/5 rounded-full" />
                    
                    <div className="relative flex items-start justify-between">
                      <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <span className="text-white/40 font-serif text-3xl">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-medium text-white mt-4 leading-snug">
                      {theme.title}
                    </h3>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                      {theme.description}
                    </p>
                    
                    {/* Articles */}
                    <div className="space-y-3">
                      {theme.articles.slice(0, 2).map((article) => (
                        <div
                          key={article.id}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group/article"
                        >
                          <BookOpen className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                          <div className="min-w-0">
                            <h4 className="text-sm font-medium text-foreground line-clamp-1 group-hover/article:text-maroon transition-colors">
                              {article.title}
                            </h4>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                              <Clock className="h-3 w-3" />
                              {article.readTime}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {theme.articles.length > 2 && (
                      <button className="mt-4 text-sm text-maroon font-medium flex items-center gap-1 hover:gap-2 transition-all group/more">
                        <span>+{theme.articles.length - 2} more articles</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA - Elegant Gradient */}
      <section className="relative py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-maroon via-accent to-navy" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent" />
        
        {/* Decorative */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />
        
        <div className="container-section relative z-10">
          <motion.div 
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Icon */}
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Sparkles className="h-10 w-10 text-gold" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Have Knowledge to <span className="font-serif italic text-gold">Share?</span>
            </h2>
            <p className="text-xl text-white/80 mb-10 leading-relaxed">
              The Knowledge Hub grows through community contributions. Share your experiences, case studies, or guidance to benefit others.
            </p>
            
            <Button size="lg" className="bg-gold hover:bg-gold-light text-foreground rounded-full px-10 text-lg h-14" asChild>
              <Link to="/contact">
                Contribute to the Hub
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default KnowledgeHub;
