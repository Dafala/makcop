import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResourceCard from "@/components/ui/ResourceCard";
import { resources } from "@/data/resources";
import knowledgeData from "@/assets/knowledge-data.jpg";

const Resources = () => {
  const categories = [...new Set(resources.map((r) => r.category))];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 opacity-20">
          <img src={knowledgeData} alt="" className="w-full h-auto object-contain" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[15vw] font-bold text-muted/5 leading-none">
          TOOLS
        </div>

        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Practical Tools</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Resources
              <span className="block font-serif italic text-muted-foreground mt-2">& Materials</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Tools, templates, and reference materials to support routine health data analysis 
              and institutionalization efforts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Resources by Category */}
      {categories.map((category, catIndex) => (
        <section 
          key={category} 
          className={`py-24 ${catIndex % 2 === 1 ? 'bg-secondary' : ''}`}
        >
          <div className="container-section">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Folder className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">{category}</h2>
              </div>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources
                .filter((r) => r.category === category)
                .map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ResourceCard
                      icon={resource.icon}
                      title={resource.title}
                      description={resource.description}
                      category={resource.category}
                      url={resource.url}
                      downloadable={resource.downloadable}
                    />
                  </motion.div>
                ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-accent text-accent-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[20vw] font-bold leading-none">SHARE</div>
        </div>
        
        <div className="container-section relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Have Resources to
              <span className="font-serif italic text-gold"> Share?</span>
            </h2>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              If you have tools, templates, or materials that have been useful in your work on 
              data use institutionalization, consider sharing them with the community.
            </p>
            <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
              <Link to="/contact">
                Submit a Resource
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
