import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import ResourceCard from "@/components/ui/ResourceCard";
import { resources } from "@/data/resources";
import knowledgeData from "@/assets/knowledge-data.jpg";

const Resources = () => {
  const categories = [...new Set(resources.map((r) => r.category))];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Resources
              </h1>
              <p className="text-lg text-muted-foreground">
                Tools, templates, and reference materials to support routine health data analysis 
                and institutionalization efforts.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={knowledgeData} 
                alt="Data analytics visualization" 
                className="w-full h-64 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resources by Category */}
      {categories.map((category) => (
        <section key={category} className="py-16 md:py-20 even:bg-secondary">
          <div className="container-section">
            <SectionHeader
              title={category}
              className="mb-8"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources
                .filter((r) => r.category === category)
                .map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    icon={resource.icon}
                    title={resource.title}
                    description={resource.description}
                    category={resource.category}
                    url={resource.url}
                    downloadable={resource.downloadable}
                  />
                ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-16 md:py-20 bg-accent text-accent-foreground">
        <div className="container-section text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Have Resources to Share?
          </h2>
          <p className="text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
            If you have tools, templates, or materials that have been useful in your work on 
            data use institutionalization, consider sharing them with the community.
          </p>
          <Button className="bg-gold text-foreground hover:bg-gold-light" asChild>
            <Link to="/contact">
              Submit a Resource
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Resources;
