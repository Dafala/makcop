import heroImage from "@/assets/hero-africa-data.jpg";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="African data analytics network visualization" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container-section text-center px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-amber font-medium text-sm md:text-base tracking-widest uppercase mb-6 opacity-0 animate-fade-up">
            Makerere University School of Public Health
          </p>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight opacity-0 animate-fade-up animation-delay-100">
            Data Analytics{" "}
            <span className="block text-amber-light">Bulletin</span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl font-display text-primary-foreground/90 mb-4 opacity-0 animate-fade-up animation-delay-200">
            Institutionalisation of Routine Health Data Analysis and Use in Africa
          </p>
          
          <p className="text-base md:text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-12 opacity-0 animate-fade-up animation-delay-300">
            Building sustainable systems for data-driven health decisions across the continent
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up animation-delay-400">
            <a 
              href="#about" 
              className="inline-flex items-center justify-center px-8 py-4 bg-amber hover:bg-amber-light text-primary font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Learn More
            </a>
            <a 
              href="#countries" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary-foreground/30 text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-all duration-300"
            >
              Country Experiences
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in animation-delay-500">
        <a href="#about" className="flex flex-col items-center text-primary-foreground/60 hover:text-primary-foreground transition-colors">
          <span className="text-sm mb-2">Scroll to explore</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
