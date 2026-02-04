import { Link } from "react-router-dom";
import { BarChart3, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About the CoP", path: "/about" },
    { label: "Knowledge Hub", path: "/knowledge-hub" },
    { label: "Events & Webinars", path: "/events" },
    { label: "Publications", path: "/publications" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-accent text-accent-foreground">
      {/* Partners Section */}
      <div className="border-b border-accent-foreground/10">
        <div className="container-section py-8">
          <p className="text-center text-sm font-medium mb-6 text-accent-foreground/80">
            Coordinated by Makerere University School of Public Health with support from our partners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-semibold">MakSPH</span>
              </div>
              <span className="text-xs text-accent-foreground/70">Makerere University</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-semibold">GF</span>
              </div>
              <span className="text-xs text-accent-foreground/70">Global Fund</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-semibold">WHO</span>
              </div>
              <span className="text-xs text-accent-foreground/70">World Health Organization</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-section py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <BarChart3 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="font-semibold text-accent-foreground">Health Data Analytics</span>
                <span className="block text-xs text-accent-foreground/70">Community of Practice</span>
              </div>
            </Link>
            <p className="text-sm text-accent-foreground/80 max-w-md">
              Supporting the institutionalisation of routine health data analysis and use across Africa 
              through peer learning, knowledge sharing, and sustained capacity building.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-accent-foreground/80 hover:text-accent-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-accent-foreground/80">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Makerere University School of Public Health, Kampala, Uganda</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-accent-foreground/80">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:cop@musph.ac.ug" className="hover:text-accent-foreground">
                  cop@musph.ac.ug
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-accent-foreground/80">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+256 414 543 872</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-accent-foreground/10">
        <div className="container-section py-4">
          <p className="text-center text-sm text-accent-foreground/60">
            © {currentYear} Health Data Analytics Community of Practice. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
