export interface Publication {
  id: string;
  title: string;
  summary: string;
  date: string;
  type: "Bulletin" | "Report" | "Brief" | "Guide";
  downloadUrl?: string;
}

export const publications: Publication[] = [
  {
    id: "bulletin-2026",
    title: "Data Analytics Bulletin 2026: Institutionalising Routine Health Data Use",
    summary: "Comprehensive overview of progress in institutionalizing routine health data analysis across participating African countries, featuring lessons from Uganda, Rwanda, Ethiopia, and Zimbabwe.",
    date: "January 2026",
    type: "Bulletin",
    downloadUrl: "#"
  },
  {
    id: "bulletin-2025",
    title: "Data Analytics Bulletin 2025: Building Capacity for Sustainable Data Use",
    summary: "Documenting capacity building initiatives and their outcomes across the Community of Practice member countries.",
    date: "January 2025",
    type: "Bulletin",
    downloadUrl: "#"
  },
  {
    id: "governance-guide",
    title: "Governance Framework for Institutionalised Data Use",
    summary: "A practical guide for establishing governance structures that support routine health data analysis at national and sub-national levels.",
    date: "September 2024",
    type: "Guide",
    downloadUrl: "#"
  },
  {
    id: "leadership-brief",
    title: "Leadership for Data-Driven Decision Making",
    summary: "Brief on the critical role of leadership in fostering a culture of data use within health systems.",
    date: "June 2024",
    type: "Brief",
    downloadUrl: "#"
  },
  {
    id: "persuade-report",
    title: "PERSuADE Project Final Report 2018-2023",
    summary: "Final report documenting the achievements, lessons learned, and sustainability pathway of the PERSuADE project.",
    date: "December 2023",
    type: "Report",
    downloadUrl: "#"
  }
];
