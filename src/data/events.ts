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
  recordingUrl?: string;
  slidesUrl?: string;
  speakers?: {
    name: string;
    title: string;
    organization: string;
  }[];
}

export const events: Event[] = [
  {
    id: "webinar-2-2026",
    title: "2nd Webinar: Visualization and Packaging of Analytical Outputs for Evidence-Based Decision-Making",
    date: "2 April 2026",
    time: "2:00 PM - 4:00 PM EAT",
    location: "Virtual (Zoom)",
    type: "upcoming",
    description: "Focus on visualization and packaging of analytical outputs for evidence-based decision-making.",
    registrationUrl: "#"
  },
  {
    id: "webinar-3-2026",
    title: "3rd Webinar: Stakeholder Engagements for Enhanced Data Use",
    date: "18 June 2026",
    time: "2:00 PM - 4:00 PM EAT",
    location: "Virtual (Zoom)",
    type: "upcoming",
    description: "Exploring stakeholder engagement strategies for enhanced routine health data use.",
    registrationUrl: "#"
  },
  {
    id: "webinar-4-2026",
    title: "4th Webinar: Using Routine Data for Action at District Level",
    date: "10 September 2026 (TBC)",
    time: "2:00 PM - 4:00 PM EAT",
    location: "Virtual (Zoom)",
    type: "upcoming",
    description: "Using routine data for action at district level to drive local health improvements.",
    registrationUrl: "#"
  },
  {
    id: "webinar-5-2026",
    title: "5th Webinar: Building Sub-National Analytics Capacity",
    date: "19 November 2026 (TBC)",
    time: "2:00 PM - 4:00 PM EAT",
    location: "Virtual (Zoom)",
    type: "upcoming",
    description: "Building sub-national analytics capacity for sustainable health data use.",
    registrationUrl: "#"
  },
  {
    id: "webinar-inaugural-2025",
    title: "Inaugural Webinar: Institutionalization of Routine Health Data Analysis and Use in Africa",
    date: "28 November 2025",
    time: "2:00 PM - 4:00 PM EAT",
    location: "Virtual (Zoom)",
    type: "past",
    description: "The inaugural webinar on institutionalization of routine health data analytics and use in Africa, marking the launch of a sustained learning platform under the Community of Practice.",
    participants: 188,
    countries: 20,
    recordingUrl: "#",
    slidesUrl: "#",
    speakers: [
      {
        name: "Prof. Fred Wabwire-Mangen",
        title: "Distinguished Epidemiologist and Professor",
        organization: "Makerere University School of Public Health"
      },
      {
        name: "Prof. Rhoda Wanyenze",
        title: "Professor and Dean",
        organization: "Makerere University School of Public Health"
      },
      {
        name: "Dr. Victor Alegana",
        title: "Lead Spatial Epidemiologist",
        organization: "WHO Africa"
      },
      {
        name: "Dr. Estifanos Biru Shargie",
        title: "Senior Specialist, Monitoring, Evaluation and Country Analysis",
        organization: "The Global Fund"
      }
    ]
  },
  {
    id: "persuade-partners-2023",
    title: "PERSuADE Partners Meeting 2023",
    date: "11-13 December 2023",
    location: "Rainbow Towers, Harare, Zimbabwe",
    type: "past",
    description: "Final partners meeting for the PERSuADE project, bringing together representatives from 12 universities and 12 Ministries of Health to discuss sustainability pathways.",
    participants: 120,
    countries: 12,
    recordingUrl: "#",
    slidesUrl: "#"
  }
];
