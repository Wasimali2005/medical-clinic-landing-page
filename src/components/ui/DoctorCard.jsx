import React from 'react';

export const DoctorCard = ({ doctor }) => {
  const { name, title, bio, imageUrl, altText } = doctor;

  return (
    <div className="group relative overflow-hidden rounded-2xl clinic-shadow bg-surface-container aspect-[4/5]">
      {/* High Resolution Doctor Portrait */}
      <img
        src={imageUrl}
        alt={altText || name}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      
      {/* Default Bottom Bar (Visible always for clear identification) */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-inverse-surface/90 to-transparent p-5 text-surface group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="font-headline-md text-lg font-bold">{name}</h3>
        <p className="text-primary-container font-label-md text-sm">{title}</p>
      </div>

      {/* Full Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/95 via-inverse-surface/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-surface">
        <h3 className="font-headline-md text-xl font-bold">{name}</h3>
        <p className="text-primary-container font-label-md text-sm mt-1 mb-2 font-semibold">{title}</p>
        <p className="text-body-md text-surface-variant text-sm line-clamp-3">{bio}</p>
        
        <div className="flex gap-3 mt-4">
          <a
            href="#booking"
            className="inline-flex items-center gap-1.5 bg-primary text-on-primary px-4 py-2 rounded-lg text-xs font-bold btn-center-expand btn-center-expand-dark"
          >
            Book Visit
          </a>
        </div>
      </div>
    </div>
  );
};
