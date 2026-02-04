export interface Country {
  id: string;
  name: string;
  flag: string;
  highlights: string[];
  description: string;
  presenter?: {
    name: string;
    title: string;
  };
  stats?: {
    label: string;
    value: string;
  }[];
  quote?: string;
}

export const countries: Country[] = [
  {
    id: "ethiopia",
    name: "Ethiopia",
    flag: "🇪🇹",
    highlights: [
      "Phased HMIS transformation anchored in national policy",
      "Nationwide DHIS2 implementation across 40,000+ health facilities",
      "Master Facility Registry as single source of truth",
      "Long-standing university partnerships for capacity building",
      "Data use embedded in planning, budgeting, and performance monitoring"
    ],
    description: "Ethiopia's phased HMIS transformation, anchored in national policy and strengthened through long-standing university partnerships, has progressively institutionalized routine data use for planning, budgeting, and performance monitoring. Over two decades, the country has transitioned from fragmented, paper-based reporting to a standardized, digital, and interoperable system.",
    presenter: {
      name: "Mr. Mesoud Mohammed Ahmed",
      title: "Lead, Statistics and Information Team, Strategic Affairs Executive Office, Ministry of Health, Ethiopia"
    },
    stats: [
      { label: "Health Facilities", value: "40,000+" },
      { label: "Population Covered", value: "120M+" }
    ],
    quote: "Routine data analysis becomes powerful when it is embedded in the DNA of the health system. Data are not an end in themselves. They are tools to improve lives, to ensure every child is vaccinated, every mother receives care, and every community thrives."
  },
  {
    id: "rwanda",
    name: "Rwanda",
    flag: "🇷🇼",
    highlights: [
      "Strong governance and enforcement culture",
      "Routine data use embedded in performance contracts",
      "Mandatory validation meetings with facility accountability",
      "Rwanda Health Intelligence Center for multi-source data integration",
      "e-Buzima electronic medical records system rollout"
    ],
    description: "Rwanda's success is anchored in strong governance and enforcement culture. Routine data use is embedded in performance contracts, validation meetings are mandatory, and facility leaders are accountable for data quality and use. The result has been high trust in routine data and reduced reliance on parallel systems.",
    presenter: {
      name: "Mr. Donatien Ngabo",
      title: "Director of Monitoring & Evaluation, Ministry of Health, Rwanda"
    },
    quote: "Rwanda has also created opportunities for cross-country learning. The Rwanda Health Intelligence Center integrates multi-source data, supports rapid analytics, and strengthens emergency preparedness. Many countries have visited Rwanda to learn from this model."
  },
  {
    id: "uganda",
    name: "Uganda",
    flag: "🇺🇬",
    highlights: [
      "National Health Data Warehouse launched November 2024",
      "Expanded DHIS2 dashboards for planning and outbreak response",
      "Data-driven supervision and mentorship programs",
      "Scorecards and public display of performance metrics",
      "Integration of EMR, eLMIS, and national reporting platforms"
    ],
    description: "Uganda has advanced institutionalization through strengthened governance structures, a National Health Data Warehouse, and expanded use of DHIS2 dashboards for planning and outbreak response. The National Health Data Warehouse brings together EMR, eLMIS, and DHIS2-based national reporting platforms for real-time health tracking.",
    presenter: {
      name: "Ms. Faridah Nansamba",
      title: "Quantitative Economist, Health Information Management, Ministry of Health, Uganda"
    },
    quote: "There is now wider availability and use of dashboards, supporting rapid interpretation of trends and identification of performance gaps. Data analysis has been formally integrated into routine programme management processes at both national and subnational levels."
  },
  {
    id: "zimbabwe",
    name: "Zimbabwe",
    flag: "🇿🇼",
    highlights: [
      "National M&E Policy foundation for governance and accountability",
      "Dedicated M&E and Health Informatics units in Ministry",
      "DHIS2 module for real-time data quality during supervision",
      "Regular data quality audits and review meetings",
      "System integration linking lab, logistics, and EHR systems"
    ],
    description: "Zimbabwe's journey toward institutionalizing routine data analysis and use has been shaped by both economic shocks and recurring public health emergencies. Following the 2008 economic downturn, the country deliberately strengthened monitoring and evaluation to ensure data-informed health-sector decision-making.",
    presenter: {
      name: "Mr. Manes Munyanyi",
      title: "Deputy Director, Health Information and Surveillance Systems, Ministry of Health and Child Care, Zimbabwe"
    },
    quote: "Within the TB program, we use a customized DHIS2 module during supportive supervision. As teams conduct supervision, the system flags data quality issues in real time, such as variances and verification factors, allowing immediate corrective action."
  }
];
