import React, { useState } from 'react';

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

  return (
    <footer className="bg-inverse-surface text-surface py-section-padding" id="contact">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-stack-lg">
        {/* Brand Column */}
        <div className="space-y-stack-lg">
          <a href="#home" className="font-headline-md text-headline-md font-bold text-surface block">
            Medixa
          </a>
          <p className="text-body-md text-surface-variant">
            Advanced healthcare solutions focused on clinical excellence, innovation, and patient-centered care. Your health is our priority.
          </p>
          <div className="flex gap-4">
            <a href="#home" className="w-10 h-10 rounded-full border border-outline flex items-center justify-center hover:bg-primary transition-all text-surface" aria-label="Share">
              <span className="material-symbols-outlined text-xl">share</span>
            </a>
            <a href="#home" className="w-10 h-10 rounded-full border border-outline flex items-center justify-center hover:bg-primary transition-all text-surface" aria-label="Website">
              <span className="material-symbols-outlined text-xl">language</span>
            </a>
            <a href="mailto:info@medixaclinic.com" className="w-10 h-10 rounded-full border border-outline flex items-center justify-center hover:bg-primary transition-all text-surface" aria-label="Email">
              <span className="material-symbols-outlined text-xl">mail</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-stack-lg">
          <h4 className="font-headline-md text-body-lg font-bold text-surface">Quick Links</h4>
          <ul className="space-y-3">
            <li><a href="#booking" className="text-surface-variant hover:text-primary transition-colors">Emergency Services</a></li>
            <li><a href="#about" className="text-surface-variant hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#about" className="text-surface-variant hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#booking" className="text-surface-variant hover:text-primary transition-colors">Patient Portal</a></li>
            <li><a href="#doctors" className="text-surface-variant hover:text-primary transition-colors">Careers</a></li>
          </ul>
        </div>

        {/* Location Column */}
        <div className="space-y-stack-lg">
          <h4 className="font-headline-md text-body-lg font-bold text-surface">Our Location</h4>
          <div className="space-y-4">
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary">location_on</span>
              <p className="text-surface-variant">123 Medical Plaza, New York, NY 10001</p>
            </div>
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary">call</span>
              <p className="text-surface-variant">+1 (212) 555-0123</p>
            </div>
            <div className="rounded-xl overflow-hidden h-32 border border-outline bg-surface-container-highest flex items-center justify-center text-on-surface-variant text-caption italic">
              [Interactive Map Placeholder]
            </div>
          </div>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-stack-lg">
          <h4 className="font-headline-md text-body-lg font-bold text-surface">Newsletter</h4>
          <p className="text-surface-variant">
            Subscribe to get health tips and clinic updates delivered to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="bg-surface-container-lowest/10 border border-outline rounded-lg px-4 py-3 text-surface focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-surface-variant/60"
            />
            <button
              type="submit"
              className="bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:opacity-90 transition-all font-semibold"
            >
              {subscribed ? 'Subscribed ✓' : 'Subscribe Now'}
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter mt-section-padding pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-caption text-surface-variant">
          © 2024 Medixa Premium Clinic. All rights reserved.
        </p>
        <div className="flex gap-6 text-caption text-surface-variant">
          <a href="#about" className="hover:text-primary transition-colors">Cookie Policy</a>
          <a href="#about" className="hover:text-primary transition-colors">Security</a>
          <a href="#home" className="hover:text-primary transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};
