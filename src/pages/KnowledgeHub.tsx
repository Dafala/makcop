import HeroSection from "@/components/knowledge/HeroSection";
import DefinitionSection from "@/components/knowledge/DefinitionSection";
import LessonsSection from "@/components/knowledge/LessonsSection";
import DataTypesSection from "@/components/knowledge/DataTypesSection";
import ThemesSection from "@/components/knowledge/ThemesSection";
import ResourcesSection from "@/components/knowledge/ResourcesSection";
import CTASection from "@/components/knowledge/CTASection";

const KnowledgeHub = () => {
  return (
    <div className="bg-background">
      <HeroSection />
      <DefinitionSection />
      <LessonsSection />
      <DataTypesSection />
      <ThemesSection />
      <ResourcesSection />
      <CTASection />
    </div>
  );
};

export default KnowledgeHub;
