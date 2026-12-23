import { Instagram, Mail } from "lucide-react";
import { Link } from "react-router-dom";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#work" },
    { name: "Skills", href: "#skills" },
  ];

  const services = [
    "Video Editing",
    "Color Grading",
    "Motion Graphics",
    "Sound Design",
    "Talking-head & Creator Content",
    "Compositing",
    "Platform Specific Optimization",
    "Visual Storytelling",
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/as_bee_07?fqnt=NTllaHd2aXlxMWxo", label: "Instagram" },
    { icon: Mail, href: "mailto:sahilbhanushali72005@gmail.com", label: "Email" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="glass-bar border-t">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToSection("#home"); }}
              className="text-2xl font-bold text-foreground hover:text-primary transition-colors"
            >
              EDITOR<span className="text-primary">SB</span>
            </a>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Sahil Bhanushali’s video editing portfolio — exploring filmmaking,
              visual storytelling, and the craft of post-production.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 glass-card glass-card-hover text-foreground flex items-center justify-center hover:text-primary rounded-xl"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Skills</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-muted-foreground">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Contact Details</h4>
            <div className="space-y-3 text-muted-foreground">
              <a href="mailto:sahilbhanushali72005@gmail.com" className="block break-words hover:text-primary">sahilbhanushali72005@gmail.com</a>
              <p>+91 7506236961</p>
              <p>Mumbai, Maharashtra, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} EDITORSB. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacypolicy" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
