import { motion } from "framer-motion";
import { knowledgeThemes, keyLessons } from "@/data/knowledge";
import decisionRoomsHero from "@/assets/decision-rooms-hero.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Large Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[20vw] font-serif italic text-muted/20 whitespace-nowrap">
          Knowledge
        </span>
      </div>
      
      {/* Vertical Line Accent */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-maroon/20 to-transparent" />
      <div className="absolute right-1/3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
      
      <div className="container-section relative z-10 min-h-screen flex items-center py-32">
        <div className="grid lg:grid-cols-12 gap-8 w-full">
          {/* Left Column - Typography */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Eyebrow with Line */}
            <div className="flex items-center gap-4 mb-12">
              <span className="text-xs font-medium tracking-[0.3em] text-maroon uppercase">
                Learning Hub
              </span>
              <div className="flex-1 h-px bg-maroon/30" />
            </div>
            
            {/* Main Title - Stacked */}
            <div className="space-y-2 mb-12">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-foreground">
                Know
              </h1>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif italic text-maroon -mt-4">
                ledge
              </h1>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-navy">
                Hub
              </h1>
            </div>
            
            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-12">
              Curated insights on institutionalizing routine health data analysis—organized by theme to guide your learning journey.
            </p>
            
            {/* Stats Row */}
            <div className="flex gap-12 pt-8 border-t border-border">
              <div>
                <div className="text-4xl font-serif text-maroon">{knowledgeThemes.length}</div>
                <div className="text-xs tracking-wider text-muted-foreground uppercase mt-1">Themes</div>
              </div>
              <div>
                <div className="text-4xl font-serif text-navy">{keyLessons.length}</div>
                <div className="text-xs tracking-wider text-muted-foreground uppercase mt-1">Lessons</div>
              </div>
              <div>
                <div className="text-4xl font-serif text-gold">15+</div>
                <div className="text-xs tracking-wider text-muted-foreground uppercase mt-1">Articles</div>
              </div>
            </div>
          </motion.div>
          
          {/* Right Column - Visual */}
          <motion.div 
            className="lg:col-span-7 relative hidden lg:flex items-center justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Decorative Frame */}
            <div className="absolute -top-20 -right-20 w-80 h-80 border border-gold/20 rounded-full" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 border border-maroon/20 rounded-full" />
            
            {/* Main Image Container */}
            <div className="relative w-full max-w-2xl">
              <div className="absolute -inset-4 bg-gradient-to-br from-maroon/5 via-transparent to-navy/5 rounded-3xl blur-2xl" />
              <div className="relative bg-card rounded-2xl shadow-2xl p-8 border">
                <img 
                  src={decisionRoomsHero} 
                  alt="Decision Rooms Framework" 
                  className="w-full rounded-lg"
                />
              </div>
              
              {/* Floating Label */}
              <div className="absolute -bottom-8 -left-8 bg-maroon text-white px-6 py-4 rounded-xl shadow-xl">
                <div className="text-xs tracking-wider uppercase opacity-70">Framework</div>
                <div className="text-lg font-medium">Decision Rooms</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs tracking-wider text-muted-foreground uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-maroon to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
