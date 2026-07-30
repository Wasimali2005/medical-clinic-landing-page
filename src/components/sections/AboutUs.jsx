import React from 'react';
import aboutImg from '../../assets/images/about-clinic.jpg';

export const AboutUs = () => {
  return (
    <section className="py-section-padding px-margin-mobile md:px-gutter bg-surface-container-low" id="about">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Image with Experience Badge */}
        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden clinic-shadow">
            <img
              src={aboutImg}
              alt="Medixa Clinic interior lobby with clean modern healthcare environment"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-2xl text-on-primary clinic-shadow hidden md:block">
            <p className="font-headline-display text-[40px] leading-none mb-2 font-extrabold">10+</p>
            <p className="font-label-md text-label-md opacity-90 uppercase tracking-widest">Years Experience</p>
          </div>
        </div>

        {/* Right Column: About Content */}
        <div className="space-y-stack-lg">
          <div className="space-y-stack-md">
            <span className="text-primary font-label-md text-label-md uppercase tracking-widest font-semibold">
              About Medixa Clinic
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
              Dedicated to Your Health with Modern Excellence
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            At Medixa Premium Clinic, we believe that healthcare is more than just treatments; it’s a commitment to your long-term wellness. Our team of specialists works tirelessly to provide integrated care solutions using the latest diagnostic tools and therapeutic techniques.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-lg">
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-primary text-3xl">verified</span>
              <div>
                <h4 className="font-headline-md text-body-lg font-bold text-on-surface">Our Mission</h4>
                <p className="text-caption text-on-surface-variant mt-1">
                  Providing accessible, high-quality healthcare through innovation and empathy.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-primary text-3xl">favorite</span>
              <div>
                <h4 className="font-headline-md text-body-lg font-bold text-on-surface">Our Vision</h4>
                <p className="text-caption text-on-surface-variant mt-1">
                  To be the global leader in patient-centric medical services and clinical research.
                </p>
              </div>
            </div>
          </div>

          <a
            href="#booking"
            className="inline-block bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-lg hover-lift font-bold"
          >
            Learn More About Us
          </a>
        </div>
      </div>
    </section>
  );
};
