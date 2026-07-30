import React from 'react';
import aboutImg from '../../assets/images/about-clinic.png';

export const AboutUs = () => {
  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 md:px-8 bg-white" id="about">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left Column: Image with Experience Badge */}
        <div className="relative">
          <div className="aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden clinic-shadow">
            <img
              src={aboutImg}
              alt="Medixa Clinic interior lobby with clean modern healthcare environment"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-primary p-6 sm:p-8 rounded-2xl text-on-primary clinic-shadow hidden md:block">
            <p className="font-headline-display text-3xl sm:text-4xl leading-none mb-1 font-extrabold">10+</p>
            <p className="font-label-md text-xs uppercase tracking-widest opacity-90 font-bold">Years Experience</p>
          </div>
        </div>

        {/* Right Column: About Content */}
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="text-primary font-label-md text-xs sm:text-sm uppercase tracking-widest font-semibold">
              About Medixa Clinic
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl text-[#061d32] font-extrabold tracking-tight">
              Dedicated to Your Health with Modern Excellence
            </h2>
          </div>
          <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
            At Medixa Premium Clinic, we believe that healthcare is more than just treatments; it’s a commitment to your long-term wellness. Our team of specialists works tirelessly to provide integrated care solutions using the latest diagnostic tools and therapeutic techniques.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-primary text-3xl shrink-0">verified</span>
              <div>
                <h4 className="font-headline-md text-base font-bold text-[#061d32]">Our Mission</h4>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Providing accessible, high-quality healthcare through innovation and empathy.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-primary text-3xl shrink-0">favorite</span>
              <div>
                <h4 className="font-headline-md text-base font-bold text-[#061d32]">Our Vision</h4>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  To be the global leader in patient-centric medical services and clinical research.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#booking"
              className="inline-block bg-primary text-on-primary font-label-md text-sm px-7 py-3.5 rounded-lg btn-center-expand btn-center-expand-dark font-bold"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
