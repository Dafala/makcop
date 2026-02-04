export interface Publication {
  id: string;
  title: string;
  summary: string;
  date: string;
  type: "Bulletin" | "Report" | "Brief" | "Guide";
  downloadUrl?: string;
  featured?: boolean;
  image?: string;
}

export const publications: Publication[] = [
  {
    id: "bulletin-2026",
    title: "Data Analytics Bulletin 2026: Institutionalisation of Routine Health Data Analysis and Use in Africa",
    summary: "Comprehensive documentation of the inaugural webinar on institutionalizing routine health data analysis, featuring country experiences from Ethiopia, Uganda, Zimbabwe and Rwanda, perspectives from WHO Africa and the Global Fund, and key lessons on governance-led institutionalization.",
    date: "January 2026",
    type: "Bulletin",
    downloadUrl: "/bulletin-2026.pdf",
    featured: true
  },
  {
    id: "bulletin-2025",
    title: "Data Analytics Bulletin 2025: Building Capacity for Sustainable Data Use",
    summary: "Documenting capacity building initiatives and their outcomes across the Community of Practice member countries, with focus on the transition from PERSuADE to sustained community learning.",
    date: "January 2025",
    type: "Bulletin",
    downloadUrl: "#",
    featured: true
  },
  {
    id: "governance-guide",
    title: "Governance Framework for Institutionalised Data Use",
    summary: "A practical guide for establishing governance structures that support routine health data analysis at national and sub-national levels. Based on lessons from PERSuADE implementation across 12 African countries.",
    date: "September 2024",
    type: "Guide",
    downloadUrl: "#"
  },
  {
    id: "leadership-brief",
    title: "Leadership for Data-Driven Decision Making",
    summary: "Brief on the critical role of leadership in fostering a culture of data use within health systems. Key insight: institutionalization is a governance and leadership challenge, not a technical fix.",
    date: "June 2024",
    type: "Brief",
    downloadUrl: "#"
  },
  {
    id: "persuade-report",
    title: "PERSuADE Project Final Report 2018-2023",
    summary: "Final report documenting the achievements of PERSuADE: 12 universities, 12 Ministries of Health, 1,500+ trained staff, 80+ analytical outputs informing National Strategic Plans in 7 countries.",
    date: "December 2023",
    type: "Report",
    downloadUrl: "#"
  },
  {
    id: "maturity-model",
    title: "Data Use Maturity Index Model",
    summary: "Framework enabling ministries to assess and track progress in institutionalizing data-driven decision-making. Piloted in five countries under PERSuADE.",
    date: "October 2023",
    type: "Guide",
    downloadUrl: "#"
  }
];
