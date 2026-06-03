import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0A0F2C] text-white pt-20 pb-8" data-testid="site-footer">
      <div className="container-x grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-gradient-to-br from-[#1B3FE4] to-[#00C2FF] font-display font-bold text-sm">
              S
            </span>
            <span className="font-display font-bold text-lg">Search-In</span>
          </div>
          <p className="font-display text-[#00C2FF] mb-3 text-sm">
            Engineering Solutions. Powering Growth.
          </p>
          <p className="text-white/65 text-sm leading-relaxed mb-5">
            A full-service IT company specializing in services, custom product
            development, and maintenance contracts.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              data-testid="social-linkedin"
              className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center hover:border-[#00C2FF] hover:text-[#00C2FF] transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              data-testid="social-instagram"
              className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center hover:border-[#00C2FF] hover:text-[#00C2FF] transition"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              data-testid="social-twitter"
              className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center hover:border-[#00C2FF] hover:text-[#00C2FF] transition"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/90 mb-4">
            Services
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/services" className="hover:text-[#00C2FF] transition" data-testid="footer-link-it-services">IT Services & Consulting</Link></li>
            <li><Link to="/services" className="hover:text-[#00C2FF] transition" data-testid="footer-link-product-dev">Custom Product Development</Link></li>
            <li><Link to="/services" className="hover:text-[#00C2FF] transition" data-testid="footer-link-amc">AMC Plans</Link></li>
            <li><Link to="/services" className="hover:text-[#00C2FF] transition" data-testid="footer-link-web">Web App Development</Link></li>
            <li><Link to="/services" className="hover:text-[#00C2FF] transition" data-testid="footer-link-mobile">Mobile App Development</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/90 mb-4">
            Company
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/" className="hover:text-[#00C2FF] transition" data-testid="footer-nav-home">Home</Link></li>
            <li><Link to="/about" className="hover:text-[#00C2FF] transition" data-testid="footer-nav-about">About Us</Link></li>
            <li><Link to="/services" className="hover:text-[#00C2FF] transition" data-testid="footer-nav-services">Services</Link></li>
            <li><Link to="/contact" className="hover:text-[#00C2FF] transition" data-testid="footer-nav-contact">Contact</Link></li>
            <li><span className="text-white/40">Privacy Policy</span></li>
            <li><span className="text-white/40">Terms & Conditions</span></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/90 mb-4">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-1 text-[#00C2FF]" />
              <a href="mailto:solutions@searchintech.in" className="hover:text-white transition" data-testid="footer-email">
                solutions@searchintech.in
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-1 text-[#00C2FF]" />
              <a href="tel:+918080109243" className="hover:text-white transition" data-testid="footer-phone">
                +91 080801 09243
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 text-[#00C2FF]" />
              <span>Pune, Maharashtra, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/55">
        <p data-testid="footer-copyright">© {year} Search-In. All Rights Reserved.</p>
        <div className="flex items-center gap-4">
          <span>Privacy Policy</span>
          <span>Terms</span>
        </div>
      </div>
    </footer>
  );
}
