export interface Country {
  id: string;
  name: string;
  highlights: string[];
  details?: string;
}

export const countries: Country[] = [
  {
    id: "uganda",
    name: "Uganda",
    highlights: [
      "Integrated data review meetings into district planning cycles",
      "Established regional data analytics teams",
      "Linked routine data analysis to quarterly performance reviews",
      "Developed standardized analysis templates for district use"
    ]
  },
  {
    id: "rwanda",
    name: "Rwanda",
    highlights: [
      "Embedded data use in community health worker supervision",
      "Automated monthly facility performance dashboards",
      "Linked data quality scores to facility accreditation",
      "Strong central coordination with decentralized implementation"
    ]
  },
  {
    id: "ethiopia",
    name: "Ethiopia",
    highlights: [
      "Performance monitoring teams at woreda level institutionalized",
      "Integration with health extension program supervision",
      "Data-driven resource allocation in annual planning",
      "Community-level data feedback mechanisms established"
    ]
  },
  {
    id: "zimbabwe",
    name: "Zimbabwe",
    highlights: [
      "Provincial data champions network established",
      "Routine analysis integrated into supportive supervision",
      "Quarterly data review meetings mandated at all levels",
      "Capacity building programs for data managers"
    ]
  }
];
