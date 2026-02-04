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
    id: "webinar-q1-2026",
    title: "Q1 2026 Webinar: Strengthening Sub-National Data Use",
    date: "March 2026",
    time: "2:00 PM - 4:00 PM EAT",
    location: "Virtual (Zoom)",
    type: "upcoming",
    description: "Focus on building data analysis capacity at district and facility levels, with experiences from PERSuADE implementation districts.",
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
