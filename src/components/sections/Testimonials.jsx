import React from 'react';
import { testimonialsData } from '../../data/testimonials';
import { TestimonialCard } from '../ui/TestimonialCard';
import { SectionHeader } from '../ui/SectionHeader';

export const Testimonials = () => {
  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 md:px-8 bg-gray-50/60">
      <div className="max-w-container-max mx-auto">
        <SectionHeader
          eyebrow="Patient Feedback"
          title="Trusted Experiences from Patients"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonialsData.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
