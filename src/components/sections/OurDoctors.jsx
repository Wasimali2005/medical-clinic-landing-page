import React from 'react';
import { doctorsData } from '../../data/doctors';
import { DoctorCard } from '../ui/DoctorCard';
import { SectionHeader } from '../ui/SectionHeader';

export const OurDoctors = () => {
  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 md:px-8 bg-white" id="doctors">
      <SectionHeader
        eyebrow="Medical Team"
        title="Meet Our Experienced Specialists"
      />

      <div className="max-w-container-max mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-8">
        {doctorsData.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </section>
  );
};
