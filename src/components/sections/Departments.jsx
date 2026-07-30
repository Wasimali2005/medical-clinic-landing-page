import React from 'react';
import { departmentsData } from '../../data/departments';
import { ServiceCard } from '../ui/ServiceCard';

export const Departments = () => {
  return (
    <section className="py-section-padding px-margin-mobile md:px-gutter bg-surface-container-low" id="departments">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="text-primary font-label-md text-label-md uppercase tracking-widest font-semibold">
              Our Specialties
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
              Comprehensive Medical Departments
            </h2>
            <p className="text-body-md text-on-surface-variant">
              From cardiology to pediatrics, our departments are led by world-class experts dedicated to clinical excellence.
            </p>
          </div>
          <a
            href="#booking"
            className="border border-primary text-primary font-label-md text-label-md px-6 py-3 rounded-lg hover:bg-primary-container/10 transition-all font-semibold"
          >
            View All Services
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-stack-lg">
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
