import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicationCard from "@/components/ui/PublicationCard";
import { publications } from "@/data/publications";
import bulletinCover from "@/assets/bulletin-cover.jpg";

const Publications = () => {
  const [filter, setFilter] = useState<string>("all");
  
  const types = ["all", ...new Set(publications.map((p) => p.type))];
  
  const filteredPublications = filter === "all" 
    ? publications 
    : publications.filter((p) => p.type === filter);

  const bulletins = publications.filter((p) => p.type === "Bulletin");

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 opacity-30">
          <img src={bulletinCover} alt="" className="w-full h-auto object-cover rounded-3xl" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[12vw] font-bold text-muted/5 leading-none">
          PUBS
        </div>

        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Knowledge Products</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Publications
              <span className="block font-serif italic text-muted-foreground mt-2">& Reports</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Data Analytics Bulletins, reports, briefs, and guides documenting our work on 
              institutionalizing routine health data analysis and use.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Bulletins */}
      <section className="py-24">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-sm font-medium text-gold uppercase tracking-widest">Featured</span>
            <h2 className="text-4xl font-bold text-foreground mt-4">
              Data Analytics
              <span className="font-serif italic text-muted-foreground"> Bulletins</span>
            </h2>
            <p className="text-lg text-muted-foreground mt-4">
              Our flagship publications documenting progress and lessons across participating countries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {bulletins.map((pub, index) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative bg-card border rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-3xl" />
                  
                  <div className="flex items-start gap-6 relative">
                    <div className="w-20 h-28 bg-gradient-to-br from-primary to-maroon-light rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <FileText className="h-10 w-10 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="inline-flex px-3 py-1 rounded-full bg-gold/20 text-foreground text-xs font-medium mb-3">
                        {pub.type}
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3">{pub.title}</h3>
                      <p className="text-muted-foreground mb-4">{pub.summary}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{pub.date}</span>
                        {pub.downloadUrl && (
                          <a
                            href={pub.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                          >
                            <Download className="w-4 h-4" />
                            Download PDF
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Publications */}
      <section className="py-24 bg-secondary">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Browse</span>
              <h2 className="text-4xl font-bold text-foreground mt-2">
                All
                <span className="font-serif italic text-muted-foreground"> Publications</span>
              </h2>
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {types.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilter(type)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filter === type
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border text-muted-foreground hover:text-foreground hover:border-primary/30"
                    }`}
                  >
                    {type === "all" ? "All" : type}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredPublications.map((pub, index) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <PublicationCard
                  title={pub.title}
                  summary={pub.summary}
                  date={pub.date}
                  type={pub.type}
                  downloadUrl={pub.downloadUrl}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Publications;
