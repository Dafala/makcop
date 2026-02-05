import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { dataTypes } from "@/data/knowledge";

const DataTypesSection = () => {
  return (
    <section className="relative py-32 bg-muted/30 overflow-hidden">
      {/* Background Typography */}
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 pointer-events-none select-none">
        <span className="text-[15rem] font-serif italic text-foreground/[0.02] whitespace-nowrap">
          Data
        </span>
      </div>
      
      <div className="container-section relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section Label */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-navy" />
              <span className="text-xs font-medium tracking-[0.3em] text-navy uppercase">
                Data Sources
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-8">
              What Data <br/>
              <span className="font-serif italic text-navy">Matter?</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md">
              Effective decision-making draws on multiple data sources. The greatest value lies at 
              <strong className="text-foreground font-medium"> district level</strong>, where decisions directly affect service delivery.
            </p>
            
            {/* Highlight Card */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-gold via-gold-light to-gold rounded-xl blur opacity-30" />
              <div className="relative bg-card rounded-xl p-8 border-l-4 border-gold">
                <div className="font-serif text-xl text-foreground italic mb-3">
                  "The greatest value of routine data lies at district level"
                </div>
                <p className="text-sm text-muted-foreground">
                  Where data drives intervention planning, supervision, and resource allocation
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Right - Data Types */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {dataTypes.map((dataType, index) => (
              <motion.div 
                key={index}
                className="group relative"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center gap-6 p-5 bg-card rounded-xl border hover:border-navy hover:shadow-lg transition-all duration-300 cursor-pointer">
                  {/* Number Circle */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-navy/10 to-maroon/10 flex items-center justify-center shrink-0 group-hover:from-navy group-hover:to-maroon transition-all duration-300">
                    <span className="font-serif text-xl text-navy group-hover:text-white transition-colors">
                      {index + 1}
                    </span>
                  </div>
                  
                  {/* Text */}
                  <span className="flex-1 font-medium text-foreground group-hover:text-navy transition-colors">
                    {dataType}
                  </span>
                  
                  {/* Arrow */}
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-navy group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DataTypesSection;
