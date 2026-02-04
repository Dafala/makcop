import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Countries", href: "#countries" },
  { label: "Lessons", href: "#lessons" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-primary/95 backdrop-blur-sm shadow-lg py-3" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="container-section">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-display text-xl font-bold text-primary-foreground">
            Data Analytics <span className="text-amber">Bulletin</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label}>
                <a 
                  href={item.href}
                  className="text-primary-foreground/80 hover:text-amber transition-colors text-sm font-medium"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="#about"
                className="px-5 py-2.5 bg-amber hover:bg-amber-light text-primary text-sm font-semibold rounded-lg transition-all"
              >
                Get Involved
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-primary-foreground p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-primary-foreground/10">
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a 
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-primary-foreground/80 hover:text-amber transition-colors text-sm font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a 
                  href="#about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-block px-5 py-2.5 bg-amber hover:bg-amber-light text-primary text-sm font-semibold rounded-lg transition-all"
                >
                  Get Involved
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
