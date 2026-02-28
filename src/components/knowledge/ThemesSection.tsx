import { motion } from "framer-motion";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { knowledgeThemes } from "@/data/knowledge";

const ThemesSection = () => {
  const gradients = [
    'from-maroon to-maroon-light',
    'from-navy to-navy-light',
    'from-gold to-gold-light',
    'from-maroon-light to-gold',
    'from-navy-light to-maroon',
    'from-gold-light to-navy'
  ];

  return (
    <section className="relative py-16 bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
      </div>
      
      <div className="container-section relative z-10">
        {/* Section Header */}
        <motion.div 
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="text-xs font-medium tracking-[0.3em] text-gold uppercase">
                Learning Paths
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
              Explore by <span className="font-serif italic text-gold">Theme</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm lg:text-right">
            Dive into curated content organized around key topics in health data institutionalization.
          </p>
        </motion.div>
        
        {/* Themes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {knowledgeThemes.map((theme, idx) => {
            const Icon = theme.icon;
            
            return (
              <motion.article 
                key={theme.id}
                className="group"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="relative h-full bg-card rounded-2xl overflow-hidden border hover:shadow-2xl hover:shadow-maroon/10 transition-all duration-500 hover:-translate-y-2">
                  {/* Header */}
                  <div className={`relative bg-gradient-to-br ${gradients[idx % gradients.length]} p-8 overflow-hidden`}>
                    {/* Decorative Circles */}
                    <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
                    <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/5 rounded-full" />
                    
                    <div className="relative flex items-start justify-between">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <span className="text-white/30 font-serif text-4xl">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-medium text-white mt-6 leading-snug">
                      {theme.title}
                    </h3>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8">
                    <p className="text-sm text-muted-foreground mb-8 line-clamp-2">
                      {theme.description}
                    </p>
                    
                    {/* Articles Preview */}
                    <div className="space-y-3">
                      {theme.articles.slice(0, 2).map((article) => (
                        <div
                          key={article.id}
                          className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer group/article"
                        >
                          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            <BookOpen className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-medium text-foreground line-clamp-1 group-hover/article:text-maroon transition-colors">
                              {article.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                              <Clock className="h-3 w-3" />
                              {article.readTime}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {theme.articles.length > 2 && (
                      <button className="mt-6 text-sm text-maroon font-medium flex items-center gap-2 hover:gap-3 transition-all group/more">
                        <span>+{theme.articles.length - 2} more articles</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ThemesSection;
