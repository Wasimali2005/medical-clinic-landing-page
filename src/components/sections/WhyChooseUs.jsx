import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: 'emergency',
      title: '24/7 Emergency',
      description: 'Round-the-clock availability for critical medical situations and urgent patient needs.'
    },
    {
      icon: 'biotech',
      title: 'Modern Tech',
      description: 'Equipped with the latest robotic surgical systems and AI-powered diagnostic imaging.'
    },
    {
      icon: 'medical_services',
      title: 'Certified Doctors',
      description: 'Our practitioners are board-certified specialists with international clinical backgrounds.'
    },
    {
      icon: 'person_check',
      title: 'Personalized Care',
      description: 'Bespoke treatment plans designed around your unique biological and lifestyle needs.'
    }
  ];

  return (
    <section className="py-section-padding px-margin-mobile md:px-gutter bg-surface">
      <SectionHeader
        eyebrow="Why Medixa"
        title="Setting the Standard for Patient Care"
      />

      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="p-8 bg-surface border border-outline-variant rounded-xl clinic-shadow hover-cyan-card cursor-pointer"
          >
            <div className="w-16 h-16 bg-primary-container/20 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">
                {feature.icon}
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-4 text-on-surface">
              {feature.title}
            </h3>
            <p className="text-body-md text-on-surface-variant">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
