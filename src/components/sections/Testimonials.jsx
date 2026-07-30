import React from 'react';
import { testimonialsData } from '../../data/testimonials';
import { TestimonialCard } from '../ui/TestimonialCard';
import { SectionHeader } from '../ui/SectionHeader';

export const Testimonials = () => {
  return (
    <section className="py-section-padding px-margin-mobile md:px-gutter bg-surface">
      <div className="max-w-container-max mx-auto">
        <SectionHeader
          eyebrow="Patient Feedback"
          title="Trusted Experiences from Patients"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {testimonialsData.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
