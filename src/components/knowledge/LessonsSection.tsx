import { motion } from "framer-motion";
import { keyLessons } from "@/data/knowledge";

const LessonsSection = () => {
  return (
    <section className="relative py-16 bg-background overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-muted/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      
      <div className="container-section relative z-10">
        {/* Section Header */}
        <motion.div 
          className="grid lg:grid-cols-12 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="lg:col-span-4">
            <div className="text-8xl md:text-9xl font-serif text-maroon/10">08</div>
          </div>
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px bg-maroon" />
              <span className="text-xs font-medium tracking-[0.3em] text-maroon uppercase">
                Community Insights
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
              Key <span className="font-serif italic text-maroon">Lessons</span>
            </h2>
          </div>
        </motion.div>
        
        {/* Lessons Grid - Asymmetric */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {keyLessons.map((lesson, index) => (
            <motion.article 
              key={lesson.id}
              className={`group relative ${
                index % 3 === 0 ? 'lg:mt-12' : index % 3 === 1 ? 'lg:mt-0' : 'lg:mt-6'
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              {/* Card */}
              <div className="relative h-full bg-card rounded-2xl border overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-maroon/10 hover:-translate-y-2">
                {/* Top Gradient Bar */}
                <div className="h-1 bg-gradient-to-r from-maroon via-gold to-navy transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                
                {/* Content */}
                <div className="p-6">
                  {/* Number */}
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-5xl font-serif text-muted-foreground/20 group-hover:text-maroon/30 transition-colors duration-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-medium text-foreground mb-3 leading-snug group-hover:text-maroon transition-colors">
                    {lesson.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {lesson.description}
                  </p>
                </div>
                
                {/* Corner Accent */}
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-muted to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LessonsSection;
