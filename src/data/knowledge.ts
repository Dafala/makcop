import { Shield, BarChart3, CheckCircle, Brain, Users, Building2 } from "lucide-react";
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

export interface KeyLesson {
  id: string;
  title: string;
  description: string;
}

export const keyLessons: KeyLesson[] = [
  {
    id: "governance-led",
    title: "Institutionalization is governance-led, not tool-driven",
    description: "Technology alone does not institutionalize data use. Sustained impact depends on leadership commitment and strong governance frameworks."
  },
  {
    id: "leadership-demand",
    title: "Leadership demand for data is decisive",
    description: "When leaders actively request and use data for decisions, it signals importance throughout the organization."
  },
  {
    id: "cop-sustainability",
    title: "Communities of Practice are critical for sustainability",
    description: "Peer learning networks sustain momentum beyond project timelines and enable cross-country knowledge exchange."
  },
  {
    id: "continuous-capacity",
    title: "One-off trainings are insufficient—capacity must be continuous and embedded",
    description: "Building analytical skills requires ongoing mentorship and integration into routine workflows, not just workshops."
  },
  {
    id: "ai-foundations",
    title: "Advanced analytics and AI require strong foundations",
    description: "Before pursuing advanced capabilities, countries must establish reliable data systems and basic analytics capacity."
  },
  {
    id: "dashboards-decisions",
    title: "Dashboards only work when linked to decisions",
    description: "Creating visualizations is not enough—they must be integrated into decision-making processes and accountability mechanisms."
  },
  {
    id: "fragmentation-governance",
    title: "Fragmentation must be solved through governance, not new systems",
    description: "Adding more systems increases complexity. Integration requires governance solutions and interoperability standards."
  },
  {
    id: "subnational-capacity",
    title: "Sub-national capacity is the weakest link",
    description: "The greatest value of routine data lies at district level, yet this is where analytical capacity gaps are most pronounced."
  }
];

export const knowledgeThemes: KnowledgeTheme[] = [
  {
    id: "governance",
    icon: Shield,
    title: "Governance and Leadership for Data Use",
    description: "Frameworks and practices for establishing governance structures that support institutionalized data use. Institutionalization is a governance and leadership challenge, not a technical fix.",
    articles: [
      {
        id: "governance-frameworks",
        title: "Building Governance Frameworks for Data Use",
        summary: "A practical approach to establishing governance structures that sustain routine health data analysis. Based on experiences from Ethiopia, Rwanda, Uganda, and Zimbabwe.",
        readTime: "8 min read"
      },
      {
        id: "leadership-accountability",
        title: "Leadership Accountability in Data-Driven Systems",
        summary: "How leaders at all levels can foster accountability for data use—lessons from Rwanda's performance contracts and mandatory validation meetings.",
        readTime: "6 min read"
      },
      {
        id: "policy-alignment",
        title: "Aligning Data Use with National Health Policies",
        summary: "Strategies for integrating routine data analysis into national health planning frameworks, as demonstrated by Ethiopia's National M&E Policy.",
        readTime: "7 min read"
      }
    ]
  },
  {
    id: "routine-analysis",
    icon: BarChart3,
    title: "Routine Data Analysis using DHIS2",
    description: "Practical guidance for conducting routine health data analysis using DHIS2 and related tools. Focus on embedding analysis into regular workflows.",
    articles: [
      {
        id: "dhis2-analytics",
        title: "Mastering DHIS2 Analytics for Routine Reporting",
        summary: "Step-by-step guide to using DHIS2 analytics features for regular program monitoring and outbreak detection.",
        readTime: "10 min read"
      },
      {
        id: "indicator-analysis",
        title: "Key Indicator Analysis Techniques",
        summary: "Methods for analyzing key health indicators to identify trends and performance gaps across HIV, TB, and malaria programs.",
        readTime: "8 min read"
      },
      {
        id: "visualization-best-practices",
        title: "Data Visualization Best Practices",
        summary: "Creating effective visualizations that communicate insights to decision-makers. Dashboards only work when linked to decisions.",
        readTime: "6 min read"
      }
    ]
  },
  {
    id: "data-quality",
    icon: CheckCircle,
    title: "Data Quality and Validation",
    description: "Approaches to ensuring data quality and implementing validation processes. High trust in routine data reduces reliance on parallel systems.",
    articles: [
      {
        id: "dqa-methods",
        title: "Data Quality Assessment Methods",
        summary: "Comprehensive methods for assessing and improving health data quality. Zimbabwe's approach using DHIS2 modules for real-time data quality flagging during supervision.",
        readTime: "9 min read"
      },
      {
        id: "validation-routines",
        title: "Establishing Validation Routines",
        summary: "Building systematic validation processes into routine data management workflows, including mandatory validation meetings.",
        readTime: "7 min read"
      }
    ]
  },
  {
    id: "advanced-analytics",
    icon: Brain,
    title: "Advanced Analytics and AI Readiness",
    description: "Preparing health systems for advanced analytics capabilities and artificial intelligence applications. Strong foundations are essential before pursuing AI.",
    articles: [
      {
        id: "ai-readiness",
        title: "Assessing AI Readiness in Health Systems",
        summary: "Framework for evaluating organizational readiness for AI-enhanced analytics. Advanced analytics require strong data foundations first.",
        readTime: "8 min read"
      },
      {
        id: "predictive-analytics",
        title: "Introduction to Predictive Analytics",
        summary: "Basics of predictive analytics and potential applications in routine health data analysis for outbreak detection and resource planning.",
        readTime: "10 min read"
      },
      {
        id: "data-repositories",
        title: "National Data Repositories and Interoperability",
        summary: "How data repositories address fragmentation, enable interoperability, and support strategic decision-making. Lessons from Uganda's National Health Data Warehouse.",
        readTime: "8 min read"
      }
    ]
  },
  {
    id: "capacity-building",
    icon: Users,
    title: "Capacity Building and Training",
    description: "Approaches to building sustainable analytical capacity. One-off trainings are insufficient—capacity must be continuous and embedded.",
    articles: [
      {
        id: "training-approaches",
        title: "From Workshops to Embedded Learning",
        summary: "Moving beyond one-off trainings to continuous, embedded capacity building. PERSuADE trained 1,500+ health staff including 934 at sub-national level.",
        readTime: "7 min read"
      },
      {
        id: "data-champions",
        title: "Building a Network of Data Champions",
        summary: "Creating and supporting data champions at district and national levels who advocate for data use and mentor peers.",
        readTime: "6 min read"
      }
    ]
  },
  {
    id: "subnational",
    icon: Building2,
    title: "Sub-National Data Use",
    description: "Strengthening data analysis capacity at district and facility levels—where decisions directly affect service delivery and community outcomes.",
    articles: [
      {
        id: "district-analytics",
        title: "District-Level Data Analysis",
        summary: "The greatest value of routine data lies at district level, where data drives intervention planning, supervision, and resource allocation.",
        readTime: "8 min read"
      },
      {
        id: "facility-data-use",
        title: "Data Use at Facility Level",
        summary: "Practical approaches for embedding data use in facility-level decision-making and quality improvement.",
        readTime: "6 min read"
      }
    ]
  }
];

export const institutionalizationDefinition = {
  term: "Institutionalization of Data Use",
  definition: "The systematic integration of data generation, analysis, interpretation, and use into governance structures, standard operating procedures, and routine workflows—such that data use becomes mandatory, trusted, and sustainable.",
  source: "Dr. Victor Alegana, Lead Spatial Epidemiologist, WHO Africa",
  additionalContext: "Institutionalization is not a technical fix—it is a governance and leadership challenge. Technology alone does not institutionalize data use. Sustained impact depends on leadership commitment and strong governance frameworks that embed data use into everyday decision-making."
};

export const dataTypes = [
  "Routine service data (DHIS2)",
  "Environmental and climate data",
  "Demographic and population data",
  "Behavioral and mobility data",
  "Campaign and intervention data",
  "Emerging non-traditional data sources"
];
