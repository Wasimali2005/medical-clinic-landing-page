import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../../assets/images/logo.png';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#departments', label: 'Departments' },
    { href: '#doctors', label: 'Doctors' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 bg-white border-b border-outline-variant/40 transition-all duration-300 ${
        isScrolled ? 'shadow-md h-16' : 'h-20'
      }`}
    >
      <div className="flex justify-between items-center w-full px-4 sm:px-6 md:px-8 max-w-container-max mx-auto h-full">
        {/* Extreme Left: Icon Logo + Brand Name "Medixa" next to it */}
        <div className="flex items-center">
          <a href="#home" className="flex items-center gap-2.5 group">
            {/* Logo Icon emblem on extreme left */}
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-colors">
              <svg className="w-6 h-6 text-primary group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 17" />
              </svg>
            </div>
            {/* Brand Name "Medixa" next to the icon emblem */}
            <span className="font-sans text-2xl font-extrabold text-[#061d32] tracking-tight group-hover:text-primary transition-colors">
              Medixa
            </span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 h-full">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveSection(link.href.substring(1))}
                className={`text-base font-bold nav-link-hover py-1 transition-colors ${
                  isActive
                    ? 'text-primary active font-extrabold'
                    : 'text-[#061d32] hover:text-primary font-bold'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#booking"
            className="hidden sm:inline-flex bg-primary text-on-primary font-label-md text-sm px-5 py-2.5 rounded-lg btn-center-expand btn-center-expand-dark font-bold shadow-sm"
          >
            Book Appointment
          </a>
          <button
            className="lg:hidden p-2 text-[#061d32] focus:outline-none rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 flex flex-col p-5 gap-3 lg:hidden shadow-2xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActiveSection(link.href.substring(1));
                setMobileMenuOpen(false);
              }}
              className="font-label-md text-base py-2.5 border-b border-gray-100 text-[#061d32] hover:text-primary font-semibold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center bg-primary text-on-primary py-3 rounded-lg font-bold mt-2 shadow-md"
          >
            Book Appointment
          </a>
        </div>
      )}
    </nav>
  );
};
