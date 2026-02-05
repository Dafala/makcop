import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="relative py-40 overflow-hidden">
      {/* Complex Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-maroon via-navy to-maroon" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-gold/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-maroon-light/20 via-transparent to-transparent" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/10 rounded-full" />
      
      {/* Floating Blurs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gold/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-maroon-light/20 rounded-full blur-3xl" />
      
      <div className="container-section relative z-10">
        <motion.div 
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-sm rounded-3xl mb-10 border border-white/20">
            <Sparkles className="h-12 w-12 text-gold" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-8">
            Have Knowledge to <br />
            <span className="font-serif italic text-gold">Share?</span>
          </h2>
          
          <p className="text-xl text-white/70 mb-12 leading-relaxed max-w-xl mx-auto">
            The Knowledge Hub grows through community contributions. Share your experiences, case studies, or guidance to benefit others.
          </p>
          
          <Button 
            size="lg" 
            className="bg-gold hover:bg-gold-light text-foreground rounded-full px-12 text-lg h-16 font-medium shadow-2xl shadow-gold/30" 
            asChild
          >
            <Link to="/contact">
              Contribute to the Hub
              <ArrowRight className="ml-3 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
