import { motion } from "framer-motion";
import { Folder } from "lucide-react";
import ResourceCard from "@/components/ui/ResourceCard";
import { resources } from "@/data/resources";

const ResourcesSection = () => {
  const categories = [...new Set(resources.map((r) => r.category))];

  return (
    <section className="py-16 bg-secondary">
      <div className="container-section">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Practical Tools</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Resources <span className="font-serif italic text-muted-foreground">& Materials</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Tools, templates, and reference materials to support routine health data analysis
            and institutionalization efforts.
          </p>
        </motion.div>

        {categories.map((category) => (
          <div key={category} className="mb-12 last:mb-0">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Folder className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">{category}</h3>
            </div>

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
        ))}
      </div>
    </section>
  );
};

export default ResourcesSection;
