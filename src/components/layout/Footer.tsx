import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import makererelogo from "@/assets/maksph-logo-new.png";
import globalFundLogo from "@/assets/global-fund-logo-new.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About the CoP", path: "/about" },
    { label: "Knowledge Hub", path: "/knowledge-hub" },
    { label: "Events & Webinars", path: "/events" },
    { label: "Publications", path: "/publications" },
    { label: "Contact", path: "/contact" },
  ];

  const partners = [
    { name: "Makerere University", abbr: "MakSPH", logo: makererelogo },
    { name: "The Global Fund", abbr: "GF", logo: globalFundLogo },
  ];

  return (
    <footer className="bg-accent text-accent-foreground">
      {/* Partners Section */}
      <div className="border-b border-accent-foreground/10">
        <div className="container-section py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <p className="text-sm font-medium text-accent-foreground/80 uppercase tracking-widest">
              Coordinated by Makerere University School of Public Health
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {partners.map((partner) => (
              <div key={partner.name} className="text-center group">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 overflow-hidden p-2 group-hover:bg-accent-foreground/10 transition-colors">
                  <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain" />
                </div>
                <span className="text-xs text-accent-foreground/70">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-section py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-gold to-maroon rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
                <div className="relative flex items-center justify-center w-14 h-14 rounded-xl bg-white overflow-hidden p-1">
                  <img src={makererelogo} alt="MakSPH Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              <div>
                <span className="font-bold text-accent-foreground block">Health Data Analytics</span>
                <span className="text-xs text-accent-foreground/70 uppercase tracking-wider">Community of Practice</span>
              </div>
            </Link>
            <p className="text-accent-foreground/80 max-w-md leading-relaxed">
              Supporting the institutionalisation of routine health data analysis and use across Africa 
              through peer learning, knowledge sharing, and sustained capacity building.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-accent-foreground/80 hover:text-accent-foreground transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-accent-foreground/80">
                <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-gold" />
                <span>Makerere University School of Public Health, Kampala, Uganda</span>
              </li>
              <li className="flex items-center gap-3 text-accent-foreground/80">
                <Mail className="h-5 w-5 shrink-0 text-gold" />
                <a href="mailto:cop@musph.ac.ug" className="hover:text-accent-foreground transition-colors">
                  cop@musph.ac.ug
                </a>
              </li>
              <li className="flex items-center gap-3 text-accent-foreground/80">
                <Phone className="h-5 w-5 shrink-0 text-gold" />
                <span>+256 414 543 872</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-accent-foreground/10">
        <div className="container-section py-6">
          <p className="text-center text-sm text-accent-foreground/60">
            © {currentYear} Health Data Analytics Community of Practice. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
