import { CheckCircle2 } from "lucide-react";

const countries = [
  {
    name: "Ethiopia",
    flag: "🇪🇹",
    highlight: "40,000+ health facilities serving 120M+ people",
    achievements: [
      "Phased HMIS transformation anchored in national policy",
      "Nationwide DHIS2 implementation",
      "Master Facility Registry as single source of truth",
      "Long-standing university partnerships"
    ],
    quote: "Routine data analysis becomes powerful when it is embedded in the DNA of the health system.",
    speaker: "Mr. Mesoud Mohammed Ahmed, Lead Statistics Team, Ministry of Health"
  },
  {
    name: "Rwanda",
    flag: "🇷🇼",
    highlight: "Strong governance and enforcement culture",
    achievements: [
      "Performance contracts embed routine data use",
      "Mandatory validation meetings",
      "Harmonized dashboards at all facility levels",
      "e-Buzima electronic medical records system"
    ],
    quote: "Rwanda Health Intelligence Center integrates multi-source data and supports rapid analytics.",
    speaker: "Mr. Donatien Ngabo, Director of M&E, Ministry of Health"
  },
  {
    name: "Uganda",
    flag: "🇺🇬",
    highlight: "National Health Data Warehouse",
    achievements: [
      "Strengthened governance structures",
      "Expanded DHIS2 dashboards for outbreak response",
      "Electronic medical records and mobile reporting",
      "Data embedded in programme management and surveillance"
    ],
    quote: "Targeted investments in digital technology improved timeliness, quality, and transparency.",
    speaker: "Ms. Faridah Nansamba, Health Information Management, Ministry of Health"
  },
  {
    name: "Zimbabwe",
    flag: "🇿🇼",
    highlight: "Integrated district health dashboards",
    achievements: [
      "Monthly data review meetings at all levels",
      "Mentorship and supportive supervision",
      "Interoperable health information systems",
      "Strong community health worker integration"
    ],
    quote: "Success depends on institutionalizing data use in everyday workflows and decisions.",
    speaker: "Country Representative"
  }
];

const CountryExperiences = () => {
  return (
    <section id="countries" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container-section">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">
            Country Experiences
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            What Works in Practice
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learnings from Ethiopia, Uganda, Zimbabwe, and Rwanda demonstrate how 
            different contexts achieve success through shared principles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {countries.map((country, index) => (
            <div 
              key={country.name}
              className="card-elevated p-8 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">{country.flag}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-primary">
                    {country.name}
                  </h3>
                  <p className="text-accent font-medium text-sm">
                    {country.highlight}
                  </p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {country.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground text-sm">{achievement}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-border">
                <p className="text-sm italic text-foreground/80 mb-2">
                  "{country.quote}"
                </p>
                <p className="text-xs text-muted-foreground">
                  — {country.speaker}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountryExperiences;
