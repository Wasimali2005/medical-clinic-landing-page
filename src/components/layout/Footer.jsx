import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Map } from 'lucide-react';

export const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail && newsletterEmail.includes('@')) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#departments', label: 'Departments' },
    { href: '#doctors', label: 'Doctors' },
    { href: '#booking', label: 'Contact' },
  ];

  return (
    <footer className="bg-[#061d32] text-white py-14 lg:py-20" id="contact">
      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {/* Brand & Social Column */}
        <div className="space-y-5">
          <a href="#home" className="font-headline-md text-2xl font-extrabold text-white block tracking-tight">
            Medixa
          </a>
          <p className="text-sm text-gray-300 leading-relaxed">
            Advanced healthcare solutions focused on clinical excellence, innovation, and patient-centered care. Your health is our priority.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {/* Gmail */}
            <a
              href="mailto:info@tech4edges.com"
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:bg-[#2cced2] hover:text-[#061d32] hover:border-[#2cced2] transition-all duration-300 shadow-sm"
              aria-label="Email"
              title="Email: info@tech4edges.com"
            >
              <Mail className="w-5 h-5" />
            </a>
            {/* WhatsApp */}
            <a
              href="https://wa.me/923374005515"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:bg-[#2cced2] hover:text-[#061d32] hover:border-[#2cced2] transition-all duration-300 shadow-sm"
              aria-label="WhatsApp"
              title="WhatsApp: 03374005515"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            {/* Instagram */}
            <a
              href="https://www.instagram.com/tech4edgesofficial?igsh=YzZoNnVubHkzMnlv"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:bg-[#2cced2] hover:text-[#061d32] hover:border-[#2cced2] transition-all duration-300 shadow-sm"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1857BNt9zY/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:bg-[#2cced2] hover:text-[#061d32] hover:border-[#2cced2] transition-all duration-300 shadow-sm"
              aria-label="Facebook"
              title="Facebook"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/tech4edges/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:bg-[#2cced2] hover:text-[#061d32] hover:border-[#2cced2] transition-all duration-300 shadow-sm"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column (Navbar Links) */}
        <div className="space-y-5">
          <h4 className="font-headline-md text-base font-bold text-white tracking-wide">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-gray-300 hover:text-[#2cced2] transition-colors duration-200 block py-0.5">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Location & Contact Column */}
        <div className="space-y-5">
          <h4 className="font-headline-md text-base font-bold text-white tracking-wide">Our Location & Contact</h4>
          <div className="space-y-3.5 text-sm">
            <a
              href="https://maps.app.goo.gl/CRy43GJPC4nXtCwo6?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-gray-300 hover:text-[#2cced2] transition-colors group"
            >
              <MapPin className="w-5 h-5 text-[#2cced2] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="leading-snug">
                Office No 322 (A) Block D, 3rd Floor Sami Tower, Ring Road Peshawar
              </span>
            </a>
            <a
              href="https://wa.me/923374005515"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-gray-300 hover:text-[#2cced2] transition-colors group"
            >
              <Phone className="w-5 h-5 text-[#2cced2] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span>Emergency / WhatsApp: 03374005515</span>
            </a>
            <a
              href="https://maps.app.goo.gl/CRy43GJPC4nXtCwo6?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2cced2]/10 hover:bg-[#2cced2] text-white hover:text-[#061d32] px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 border border-[#2cced2]/30 mt-2"
            >
              <Map className="w-4 h-4" />
              <span>Open Live Location Map</span>
            </a>
          </div>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-5">
          <h4 className="font-headline-md text-base font-bold text-white tracking-wide">Newsletter</h4>
          <p className="text-sm text-gray-300 leading-relaxed">
            Subscribe to get health tips and clinic updates delivered to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="bg-white/5 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white focus:ring-1 focus:ring-[#2cced2] focus:border-[#2cced2] outline-none transition-all placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="bg-primary text-on-primary font-label-md text-sm py-2.5 rounded-lg btn-center-expand btn-center-expand-dark font-semibold shadow-sm"
            >
              {subscribed ? 'Subscribed ✓' : 'Subscribe Now'}
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-8 mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <p>© 2026 Medixa Clinic. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#about" className="hover:text-[#2cced2] transition-colors">Privacy Policy</a>
          <a href="#about" className="hover:text-[#2cced2] transition-colors">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};
