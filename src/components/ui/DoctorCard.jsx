import React from 'react';

export const DoctorCard = ({ doctor }) => {
  const { name, title, bio, imageUrl, altText } = doctor;

  return (
    <div className="group relative overflow-hidden rounded-2xl clinic-shadow bg-surface-container aspect-[4/5]">
      {/* Framed at exactly 70% body with unaltered facial structure (object-position: center top) */}
      <img
        src={imageUrl}
        alt={altText || name}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Dark gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/95 via-inverse-surface/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-surface">
        <h3 className="font-headline-md text-headline-md font-bold">{name}</h3>
        <p className="text-primary-fixed font-label-md text-label-md mt-1 mb-2">{title}</p>
        <p className="text-body-md text-surface-variant line-clamp-3">{bio}</p>
        
        <div className="flex gap-3 mt-4">
          <a
            href="#booking"
            className="text-surface hover:text-primary-fixed transition-colors flex items-center gap-1 text-caption font-semibold"
            title="Book Appointment"
          >
            <span className="material-symbols-outlined text-xl">calendar_month</span>
            Book Visit
          </a>
        </div>
      </div>
    </div>
  );
};
