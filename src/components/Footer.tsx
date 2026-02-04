import { Mail, MapPin, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-section py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold mb-4">
              Data Analytics <span className="text-amber">Bulletin</span>
            </h3>
            <p className="text-primary-foreground/70 mb-6 max-w-md leading-relaxed">
              A publication of the Community of Practice on Data Analytics and Use, 
              coordinated by Makerere University School of Public Health in collaboration 
              with the Global Fund.
            </p>
            <p className="text-sm text-primary-foreground/50">
              © 2026 Makerere University School of Public Health. All rights reserved.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Makerere University<br />
                  School of Public Health<br />
                  Kampala, Uganda
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber" />
                <a 
                  href="mailto:sph@musph.ac.ug" 
                  className="text-primary-foreground/70 text-sm hover:text-amber transition-colors"
                >
                  sph@musph.ac.ug
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#about" 
                  className="text-primary-foreground/70 text-sm hover:text-amber transition-colors inline-flex items-center gap-2"
                >
                  About the Initiative
                </a>
              </li>
              <li>
                <a 
                  href="#countries" 
                  className="text-primary-foreground/70 text-sm hover:text-amber transition-colors inline-flex items-center gap-2"
                >
                  Country Experiences
                </a>
              </li>
              <li>
                <a 
                  href="#lessons" 
                  className="text-primary-foreground/70 text-sm hover:text-amber transition-colors inline-flex items-center gap-2"
                >
                  Key Lessons
                </a>
              </li>
              <li>
                <a 
                  href="https://www.theglobalfund.org" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 text-sm hover:text-amber transition-colors inline-flex items-center gap-2"
                >
                  The Global Fund
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-section py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
            <p>
              Inaugural Webinar: November 28, 2025 · 188 Participants · 20 Countries
            </p>
            <div className="flex items-center gap-6">
              <span>Funded by The Global Fund</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
