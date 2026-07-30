import React from 'react';

export const TestimonialCard = ({ testimonial }) => {
  const { name, role, quote, rating, avatarUrl } = testimonial;

  return (
    <div className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant hover-lift">
      <div className="flex text-primary mb-4">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`material-symbols-outlined ${i < rating ? 'fill-1' : ''}`}
          >
            star
          </span>
        ))}
      </div>
      <p className="text-body-md text-on-surface-variant italic mb-6">
        {quote}
      </p>
      <div className="flex items-center gap-4">
        <img
          src={avatarUrl}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-headline-md text-body-md font-bold text-on-surface">{name}</p>
          <p className="text-caption text-on-surface-variant">{role}</p>
        </div>
      </div>
    </div>
  );
};
