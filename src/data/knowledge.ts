import { Shield, BarChart3, CheckCircle, Brain } from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface KnowledgeTheme {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  articles: KnowledgeArticle[];
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  summary: string;
  readTime: string;
}

export const knowledgeThemes: KnowledgeTheme[] = [
  {
    id: "governance",
    icon: Shield,
    title: "Governance and Leadership for Data Use",
    description: "Frameworks and practices for establishing governance structures that support institutionalized data use.",
    articles: [
      {
        id: "governance-frameworks",
        title: "Building Governance Frameworks for Data Use",
        summary: "A practical approach to establishing governance structures that sustain routine health data analysis.",
        readTime: "8 min read"
      },
      {
        id: "leadership-accountability",
        title: "Leadership Accountability in Data-Driven Systems",
        summary: "How leaders at all levels can foster accountability for data use in health program management.",
        readTime: "6 min read"
      },
      {
        id: "policy-alignment",
        title: "Aligning Data Use with National Health Policies",
        summary: "Strategies for integrating routine data analysis into national health planning frameworks.",
        readTime: "7 min read"
      }
    ]
  },
  {
    id: "routine-analysis",
    icon: BarChart3,
    title: "Routine Data Analysis using DHIS2",
    description: "Practical guidance for conducting routine health data analysis using DHIS2 and related tools.",
    articles: [
      {
        id: "dhis2-analytics",
        title: "Mastering DHIS2 Analytics for Routine Reporting",
        summary: "Step-by-step guide to using DHIS2 analytics features for regular program monitoring.",
        readTime: "10 min read"
      },
      {
        id: "indicator-analysis",
        title: "Key Indicator Analysis Techniques",
        summary: "Methods for analyzing key health indicators to identify trends and performance gaps.",
        readTime: "8 min read"
      },
      {
        id: "visualization-best-practices",
        title: "Data Visualization Best Practices",
        summary: "Creating effective visualizations that communicate insights to decision-makers.",
        readTime: "6 min read"
      }
    ]
  },
  {
    id: "data-quality",
    icon: CheckCircle,
    title: "Data Quality and Validation",
    description: "Approaches to ensuring data quality and implementing validation processes.",
    articles: [
      {
        id: "dqa-methods",
        title: "Data Quality Assessment Methods",
        summary: "Comprehensive methods for assessing and improving health data quality at all levels.",
        readTime: "9 min read"
      },
      {
        id: "validation-routines",
        title: "Establishing Validation Routines",
        summary: "Building systematic validation processes into routine data management workflows.",
        readTime: "7 min read"
      }
    ]
  },
  {
    id: "advanced-analytics",
    icon: Brain,
    title: "Advanced Analytics and AI Readiness",
    description: "Preparing health systems for advanced analytics capabilities and artificial intelligence applications.",
    articles: [
      {
        id: "ai-readiness",
        title: "Assessing AI Readiness in Health Systems",
        summary: "Framework for evaluating organizational readiness for AI-enhanced analytics.",
        readTime: "8 min read"
      },
      {
        id: "predictive-analytics",
        title: "Introduction to Predictive Analytics",
        summary: "Basics of predictive analytics and potential applications in routine health data analysis.",
        readTime: "10 min read"
      }
    ]
  }
];

export const institutionalizationDefinition = {
  term: "Institutionalization of Data Use",
  definition: "The process by which routine health data analysis and use becomes embedded in the regular practices, structures, and culture of health systems—moving beyond project-driven or individual efforts to become a sustained organizational norm supported by governance, leadership, and accountability mechanisms."
};
