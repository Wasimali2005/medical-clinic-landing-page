import React from 'react';

export const SectionHeader = ({ eyebrow, title, description, align = 'center' }) => {
  const alignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center mx-auto';

  return (
    <div className={`max-w-2xl ${alignClass} space-y-3 mb-10 sm:mb-14`}>
      {eyebrow && (
        <span className="text-primary font-label-md text-xs sm:text-sm uppercase tracking-widest font-semibold block">
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="font-headline-lg text-3xl sm:text-4xl text-[#061d32] font-extrabold tracking-tight">
          {title}
        </h2>
      )}
      {description && (
        <p className="text-body-md text-sm sm:text-base text-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  );
};
