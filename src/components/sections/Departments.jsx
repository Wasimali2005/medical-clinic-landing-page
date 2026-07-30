import React from 'react';
import { departmentsData } from '../../data/departments';
import { ServiceCard } from '../ui/ServiceCard';

export const Departments = () => {
  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 md:px-8 bg-gray-50/70" id="departments">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-14 gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-primary font-label-md text-xs sm:text-sm uppercase tracking-widest font-semibold">
              Our Specialties
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl text-[#061d32] font-extrabold tracking-tight">
              Comprehensive Medical Departments
            </h2>
            <p className="text-body-md text-sm sm:text-base text-on-surface-variant">
              From cardiology to pediatrics, our departments are led by world-class experts dedicated to clinical excellence.
            </p>
          </div>
          <a
            href="#booking"
            className="border border-primary text-primary font-label-md text-sm px-6 py-3 rounded-lg btn-center-expand hover:bg-primary/5 font-semibold shrink-0"
          >
            View All Services
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {departmentsData.map((dept) => (
            <ServiceCard
              key={dept.id}
              icon={dept.icon}
              title={dept.title}
              description={dept.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
