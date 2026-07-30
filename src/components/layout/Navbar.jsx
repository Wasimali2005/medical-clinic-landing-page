import React, { useState, useEffect } from 'react';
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
      className={`sticky top-0 z-50 bg-surface border-b border-outline-variant transition-all duration-300 ${
        isScrolled ? 'shadow-lg h-16' : 'h-20'
      }`}
    >
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto h-full">
        {/* Brand / Logo */}
        <div className="flex items-center">
          <a href="#home" className="flex items-center">
            <img src={logoImg} alt="Medixa Logo" className="h-10 object-contain" />
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-stack-lg h-full">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveSection(link.href.substring(1))}
                className={`font-label-md text-label-md transition-colors ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center">
          <a
            href="#booking"
            className="bg-primary-container text-on-primary-container font-label-md text-label-md px-6 py-3 rounded-lg hover:opacity-90 transition-all font-bold shadow-sm"
          >
            Book Appointment
          </a>
          <button
            className="lg:hidden ml-4 text-on-surface focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface border-b border-outline-variant flex flex-col p-4 gap-4 lg:hidden shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActiveSection(link.href.substring(1));
                setMobileMenuOpen(false);
              }}
              className="font-label-md py-2 border-b border-outline-variant/30 text-on-surface hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
