export interface EventMaterial {
  title: string;
  type:
    | "slides"
    | "report"
    | "brief"
    | "tool"
    | "poster"
    | "programme"
    | "other";
  url: string;
}

export interface EventSpeaker {
  name: string;
  organization: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  type: "upcoming" | "past";
  description?: string;
  participants?: number;
  countries?: number;
  registrationUrl?: string;
  surveyUrl?: string;
  recordingUrl?: string;
  posterUrl?: string;
  materials?: EventMaterial[];
  speakers?: EventSpeaker[];
}

export const events: Event[] = [
  {
    id: "webinar-q3-2026",
    title:
      "From National Dashboards to District Action: Strengthening Subnational Data Use for Planning, Supervision and Service Delivery",
    date: "1 October 2026",
    time: "11:00 AM - 1:00 PM EAT",
    location: "Virtual (Zoom)",
    type: "past",
    description:
      "This regional webinar explored how national health data systems and dashboards can be translated into practical subnational action for planning, supervision and service delivery.",
    recordingUrl: "https://youtu.be/bwLUPPdpaHs",
    posterUrl: "/images/events/subnational-data-use-2026.png",
    surveyUrl: "/survey",
    materials: [
      {
        title: "Event Poster",
        type: "poster",
        url: "/images/events/subnational-data-use-2026.png",
      },
    ],
  },

 {
  id: "webinar-q4-2026",
  title:
    "Closing the Data Use Cycle: From Data Generation to Decisions, Action and Learning",
  date: "3 December 2026",
  time: "2:00 PM - 4:00 PM EAT",
  location: "Virtual (Zoom)",
  type: "upcoming",
  description:
    "This DATACOP webinar will explore how data generation, analysis, interpretation, decisions, action and learning contribute to evidence-informed health planning and service delivery. Please note: the webinar has been rescheduled to 3 December 2026, 2:00 PM - 4:00 PM EAT.",
  posterUrl: "/images/events/q4-2026-webinar-poster.jpg",

  surveyUrl: "/survey/q4-2026",

  registrationUrl:
    "https://us06web.zoom.us/meeting/register/8QmfpB0qTYSAuRALJ5-FPg",
},

  {
    id: "webinar-3-2026",
    title:
      "Stakeholder Engagement for Enhanced Health Data Use: Moving Beyond Data and Dashboards to Decisions, Policy and Action",
    date: "16 July 2026",
    time: "11:00 AM - 1:00 PM EAT",
    location: "Virtual",
    type: "past",
    description:
      "A regional learning session focused on strengthening stakeholder engagement so that health data and analytical outputs are translated into decisions, policy and action.",
    recordingUrl: "https://youtu.be/fiOlLSd_-dM",
    posterUrl: "/images/events/stakeholder-engagement-2026.png",
    materials: [
      {
        title: "Event Poster",
        type: "poster",
        url: "/images/events/stakeholder-engagement-2026.png",
      },
    ],
  },

  {
    id: "webinar-2-2026",
    title:
      "Strengthening Health Data Visualization for Evidence-Based Decision-Making",
    date: "2 April 2026",
    time: "11:00 AM - 1:00 PM EAT",
    location: "Virtual",
    type: "past",
    description:
      "A regional webinar on health data visualization and the packaging of analytical outputs to strengthen evidence-based decision-making at national and subnational levels.",
    recordingUrl: "https://youtu.be/rCTy8cxxeXk",
    posterUrl: "/images/events/health-data-visualization-2026.png",
    materials: [
      {
        title: "Event Poster",
        type: "poster",
        url: "/images/events/health-data-visualization-2026.png",
      },
    ],
  },

  {
    id: "webinar-inaugural-2025",
    title:
      "Institutionalization of Routine Health Data Analytics and Use in Africa",
    date: "28 November 2025",
    time: "11:00 AM - 1:00 PM EAT",
    location: "Virtual",
    type: "past",
    description:
      "The inaugural regional Health Data Analytics Community of Practice webinar brought together participants from across Africa to discuss the institutionalization of routine health data analytics and use.",
    participants: 188,
    countries: 20,
    recordingUrl: "https://youtu.be/naauqDBQzCA",
    posterUrl: "/images/events/inaugural-webinar-2025.png",
    materials: [
      {
        title: "Event Poster",
        type: "poster",
        url: "/images/events/inaugural-webinar-2025.png",
      },
    ],
    speakers: [
      {
        name: "Dr. Rhoda Wanyenze",
        organization: "Makerere University School of Public Health",
      },
      {
        name: "Dr. Victor Alegana",
        organization: "Health Data Analytics Community of Practice",
      },
      {
        name: "Dr. Merawi Aragaw Tegegne",
        organization: "Africa Centres for Disease Control and Prevention",
      },
      {
        name: "Prof. Fred Wabwire-Mangen",
        organization: "Makerere University School of Public Health",
      },
    ],
  },

  {
    id: "persuade-partners-2023",
    title: "PERSuADE Partners Meeting",
    date: "2023",
    location: "Regional",
    type: "past",
    description:
      "A regional partner engagement supporting collaboration, learning and the use of evidence for health decision-making.",
    materials: [],
  },
];
