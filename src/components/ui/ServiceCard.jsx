import React from 'react';

export const ServiceCard = ({ icon, title, description, linkText = "Learn More" }) => {
  return (
    <div className="group bg-surface p-10 border border-outline-variant rounded-xl hover-cyan-card cursor-pointer clinic-shadow">
      <span className="material-symbols-outlined text-4xl text-primary mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </span>
      <h3 className="font-headline-md text-headline-md mb-3 text-on-surface">
        {title}
      </h3>
      <p className="text-body-md text-on-surface-variant mb-6">
        {description}
      </p>
      <a
        href="#booking"
        className="inline-flex items-center text-primary font-label-md gap-2 group-hover:gap-4 transition-all"
      >
        {linkText} <span className="material-symbols-outlined text-base">arrow_forward</span>
      </a>
    </div>
  );
};
