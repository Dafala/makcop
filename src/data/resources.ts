import { FileSpreadsheet, BookOpen, Link2, GraduationCap, Database, BarChart } from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface Resource {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  category: string;
  url?: string;
  downloadable?: boolean;
}

export const resources: Resource[] = [
  {
    id: "dhis2-guide",
    icon: Database,
    title: "DHIS2 Routine Analysis Guide",
    description: "Step-by-step guide for conducting routine data analysis using DHIS2 analytics tools.",
    category: "Tools & Templates",
    url: "#",
    downloadable: true
  },
  {
    id: "analysis-templates",
    icon: FileSpreadsheet,
    title: "District Analysis Templates",
    description: "Standardized Excel templates for district-level health data analysis and reporting.",
    category: "Tools & Templates",
    url: "#",
    downloadable: true
  },
  {
    id: "data-quality-checklist",
    icon: BarChart,
    title: "Data Quality Assessment Checklist",
    description: "Comprehensive checklist for assessing data quality at facility and district levels.",
    category: "Tools & Templates",
    url: "#",
    downloadable: true
  },
  {
    id: "who-guidelines",
    icon: BookOpen,
    title: "WHO Health Data Guidelines",
    description: "World Health Organization guidelines on health information systems and data use.",
    category: "External Resources",
    url: "https://www.who.int/data",
    downloadable: false
  },
  {
    id: "global-fund",
    icon: Link2,
    title: "Global Fund Resources",
    description: "Technical resources and guidelines from the Global Fund for health system strengthening.",
    category: "External Resources",
    url: "https://www.theglobalfund.org",
    downloadable: false
  },
  {
    id: "dhis2-docs",
    icon: Database,
    title: "DHIS2 Documentation",
    description: "Official DHIS2 documentation for system configuration and data analysis.",
    category: "External Resources",
    url: "https://docs.dhis2.org",
    downloadable: false
  },
  {
    id: "training-curriculum",
    icon: GraduationCap,
    title: "Data Analysis Training Curriculum",
    description: "Comprehensive training curriculum for building data analysis capacity at sub-national levels.",
    category: "Capacity Building",
    url: "#",
    downloadable: true
  }
];
