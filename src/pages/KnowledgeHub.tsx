import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Lightbulb, Sparkles, ChevronRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { knowledgeThemes, institutionalizationDefinition, keyLessons, dataTypes } from "@/data/knowledge";
import decisionRoomsModel from "@/assets/decision-rooms-model.png";
import drAlegana from "@/assets/dr-alegana.jpg";
import decisionRoomsHero from "@/assets/decision-rooms-hero.png";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const KnowledgeHub = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section - Modern Creative */}
      <section className="relative min-h-[70vh] flex items-center">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-accent to-maroon" />
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        {/* Floating Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-maroon/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="container-section relative z-10 py-20">
          <motion.div 
            className="grid lg:grid-cols-2 gap-16 items-center"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-white/90 mb-6">
                <Sparkles className="h-4 w-4 text-gold" />
                <span>Curated Learning Resources</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Knowledge
                <span className="block bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
                  Hub
                </span>
              </h1>
              <p className="text-xl text-white/80 mb-8 max-w-xl leading-relaxed">
                Explore curated insights on institutionalizing routine health data analysis—organized by theme to accelerate your learning journey.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light rounded-full px-8">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Start Exploring
                </Button>
              </div>
            </motion.div>
            
            <motion.div 
              variants={fadeInUp}
              className="hidden lg:flex justify-center"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-gold/20 to-maroon/20 rounded-3xl blur-2xl" />
                <img 
                  src={decisionRoomsHero} 
                  alt="Decision Rooms Model" 
                  className="relative w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Definition Card - Glassmorphism Style */}
      <section className="py-20 bg-background">
        <div className="container-section">
          <motion.div 
            className="relative overflow-hidden rounded-3xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent via-navy to-accent" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjIiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-50" />
            
            <div className="relative p-8 md:p-12 lg:p-16">
              <div className="flex flex-col lg:flex-row gap-10 items-center">
                {/* Left - Avatar */}
                <div className="shrink-0">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gradient-to-r from-gold to-maroon rounded-full blur-md opacity-60" />
                    <img 
                      src={drAlegana} 
                      alt="Dr. Victor Alegana" 
                      className="relative w-28 h-28 rounded-full object-cover ring-4 ring-white/20"
                    />
                  </div>
                </div>
                
                {/* Center - Quote */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 text-gold text-sm font-medium mb-4">
                    <Zap className="h-4 w-4" />
                    Key Definition
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {institutionalizationDefinition.term}
                  </h2>
                  <p className="text-lg text-white/90 leading-relaxed mb-4">
                    "{institutionalizationDefinition.definition}"
                  </p>
                  <p className="text-white/70 mb-4">
                    {institutionalizationDefinition.additionalContext}
                  </p>
                  <div className="text-sm text-gold font-medium">
                    — {institutionalizationDefinition.source}
                  </div>
                </div>
                
                {/* Right - Model Image */}
                <div className="shrink-0 hidden md:block">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <img 
                      src={decisionRoomsModel} 
                      alt="Decision Rooms Model" 
                      className="w-48 h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Lessons - Modern Cards */}
      <section className="py-20 bg-secondary">
        <div className="container-section">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-maroon/10 rounded-full px-4 py-2 text-sm text-maroon font-medium mb-4">
              <Lightbulb className="h-4 w-4" />
              Community Insights
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Eight Key Lessons
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Strategic insights from country experiences, expert reflections, and panel discussions.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            {keyLessons.map((lesson, index) => (
              <motion.div 
                key={lesson.id}
                variants={fadeInUp}
                className="group relative bg-card rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border"
              >
                {/* Accent Line */}
                <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-maroon via-gold to-navy rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Number Badge */}
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-maroon to-navy text-white font-bold text-lg mb-4">
                  {index + 1}
                </div>
                
                <h3 className="font-semibold text-foreground mb-3 group-hover:text-maroon transition-colors">
                  {lesson.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lesson.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What Data Matter - Creative Grid */}
      <section className="py-20 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-navy/10 rounded-full px-4 py-2 text-sm text-navy font-medium mb-4">
                <Zap className="h-4 w-4" />
                Data Sources
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                What Data <span className="text-maroon">Matter?</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Effective decision-making draws on multiple data sources. The greatest value of routine data lies at 
                <strong className="text-foreground"> district level</strong>, where decisions directly affect service delivery and community outcomes.
              </p>
            </motion.div>
            
            <motion.div 
              className="space-y-4"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
            >
              {dataTypes.map((dataType, index) => (
                <motion.div 
                  key={index}
                  variants={fadeInUp}
                  className="group flex items-center gap-4 p-4 bg-card rounded-xl border hover:border-gold hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-maroon/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Lightbulb className="h-6 w-6 text-gold" />
                  </div>
                  <span className="text-foreground font-medium">{dataType}</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground ml-auto group-hover:text-gold group-hover:translate-x-1 transition-all" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Themes - Modern Bento Grid */}
      <section className="py-20 bg-secondary">
        <div className="container-section">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 rounded-full px-4 py-2 text-sm text-gold font-medium mb-4">
              <BookOpen className="h-4 w-4" />
              Learning Paths
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore by Theme
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dive into curated content organized around key topics in health data institutionalization.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            {knowledgeThemes.map((theme, idx) => {
              const Icon = theme.icon;
              const colors = [
                'from-maroon to-maroon-light',
                'from-navy to-navy-light',
                'from-gold to-gold-light',
                'from-accent to-navy',
                'from-maroon to-gold',
                'from-navy to-maroon'
              ];
              
              return (
                <motion.div 
                  key={theme.id}
                  variants={fadeInUp}
                  className="group relative bg-card rounded-2xl overflow-hidden border hover:shadow-xl transition-all duration-300"
                >
                  {/* Header with Gradient */}
                  <div className={`h-32 bg-gradient-to-br ${colors[idx % colors.length]} p-6 relative overflow-hidden`}>
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full" />
                    <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full" />
                    <div className="relative">
                      <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white line-clamp-1">{theme.title}</h3>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {theme.description}
                    </p>
                    
                    <div className="space-y-2">
                      {theme.articles.slice(0, 2).map((article) => (
                        <div
                          key={article.id}
                          className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group/article"
                        >
                          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            <BookOpen className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-foreground line-clamp-1 group-hover/article:text-maroon transition-colors">
                              {article.title}
                            </h4>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {article.readTime}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {theme.articles.length > 2 && (
                      <button className="mt-4 text-sm text-maroon font-medium flex items-center gap-1 hover:gap-2 transition-all">
                        +{theme.articles.length - 2} more articles
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA - Modern Gradient */}
      <section className="py-20 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-maroon via-accent to-navy" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container-section relative z-10">
          <motion.div 
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="h-8 w-8 text-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Have Knowledge to Share?
            </h2>
            <p className="text-lg text-white/80 mb-8">
              The Knowledge Hub grows through community contributions. If you have experiences, case studies, 
              or guidance that could benefit others, we'd love to hear from you.
            </p>
            <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light rounded-full px-8" asChild>
              <Link to="/contact">
                Contribute to the Knowledge Hub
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
