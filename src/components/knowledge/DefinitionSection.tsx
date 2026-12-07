import { motion } from "framer-motion";
import { institutionalizationDefinition } from "@/data/knowledge";
import drAlegana from "@/assets/dr-alegana.jpg";
import decisionRoomsModel from "@/assets/decision-rooms-model.webp";

const DefinitionSection = () => {
  return (
    <section className="relative py-16 bg-navy overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 20% 50%, hsl(var(--gold)) 0%, transparent 50%),
                              radial-gradient(circle at 80% 50%, hsl(var(--maroon)) 0%, transparent 50%)`
          }} 
        />
      </div>
      
      {/* Large Quote Mark */}
      <div className="absolute top-20 left-10 text-[25rem] font-serif text-white/5 leading-none pointer-events-none select-none">
        "
      </div>
      
      <div className="container-section relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Author Column */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative inline-block">
              {/* Glow Effect */}
              <div className="absolute -inset-2 bg-gradient-to-br from-gold via-maroon to-gold rounded-full blur-lg opacity-50" />
              <img 
                src={drAlegana} 
                alt="Dr. Victor Alegana" 
                className="relative w-32 h-32 rounded-full object-cover ring-4 ring-white/20"
              />
            </div>
            <div className="mt-6 space-y-1">
              <div className="text-white font-medium text-lg">Dr. Victor Alegana</div>
              <div className="text-white/60 text-sm">Lead Spatial Epidemiologist</div>
              <div className="text-gold text-sm font-medium">WHO Africa</div>
            </div>
          </motion.div>
          
          {/* Quote Column */}
          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 bg-gold/20 rounded-full">
                <span className="text-gold text-sm font-medium tracking-wider uppercase">Definition</span>
              </div>
              
              <blockquote className="text-lg md:text-xl lg:text-2xl text-white font-light leading-relaxed">
                <span className="font-serif italic">"{institutionalizationDefinition.definition}"</span>
              </blockquote>
              
              <p className="text-white/60 text-base leading-relaxed">
                {institutionalizationDefinition.additionalContext}
              </p>
            </div>
          </motion.div>
          
          {/* Model Column */}
          <motion.div 
            className="lg:col-span-3 flex justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-white/5 rounded-2xl blur-xl" />
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <img 
                  src={decisionRoomsModel} 
                  alt="Decision Rooms Model" 
                  className="w-44"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DefinitionSection;
