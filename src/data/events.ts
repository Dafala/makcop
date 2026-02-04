export interface Event {
  id: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  type: "upcoming" | "past";
  participants?: number;
  countries?: number;
  recordingUrl?: string;
  slidesUrl?: string;
  registrationUrl?: string;
}

export const events: Event[] = [
  {
    id: "webinar-q1-2026",
    title: "Q1 2026: Advanced Analytics and AI Readiness in African Health Systems",
    date: "March 15, 2026",
    time: "14:00 - 16:00 EAT",
    location: "Virtual (Zoom)",
    type: "upcoming",
    registrationUrl: "#"
  },
  {
    id: "webinar-q4-2025",
    title: "Q4 2025: Data Quality Assurance and Validation Practices",
    date: "December 10, 2025",
    time: "14:00 - 16:00 EAT",
    location: "Virtual (Zoom)",
    type: "past",
    participants: 188,
    countries: 20,
    recordingUrl: "#",
    slidesUrl: "#"
  },
  {
    id: "webinar-q3-2025",
    title: "Q3 2025: Governance Frameworks for Sustainable Data Use",
    date: "September 15, 2025",
    time: "14:00 - 16:00 EAT",
    location: "Virtual (Zoom)",
    type: "past",
    participants: 165,
    countries: 18,
    recordingUrl: "#",
    slidesUrl: "#"
  },
  {
    id: "webinar-q2-2025",
    title: "Q2 2025: Building Data Champions Networks",
    date: "June 12, 2025",
    time: "14:00 - 16:00 EAT",
    location: "Virtual (Zoom)",
    type: "past",
    participants: 142,
    countries: 16,
    recordingUrl: "#",
    slidesUrl: "#"
  },
  {
    id: "webinar-q1-2025",
    title: "Q1 2025: Integrating Data Use into Planning Cycles",
    date: "March 18, 2025",
    time: "14:00 - 16:00 EAT",
    location: "Virtual (Zoom)",
    type: "past",
    participants: 156,
    countries: 17,
    recordingUrl: "#",
    slidesUrl: "#"
  }
];
