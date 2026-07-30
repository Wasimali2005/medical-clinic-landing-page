import React from 'react';
import { doctorsData } from '../../data/doctors';
import { DoctorCard } from '../ui/DoctorCard';
import { SectionHeader } from '../ui/SectionHeader';

export const OurDoctors = () => {
  return (
    <section className="py-section-padding px-margin-mobile md:px-gutter bg-surface" id="doctors">
      <SectionHeader
        eyebrow="Medical Team"
        title="Meet Our Experienced Specialists"
      />

      <div className="max-w-container-max mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {doctorsData.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </section>
  );
};
