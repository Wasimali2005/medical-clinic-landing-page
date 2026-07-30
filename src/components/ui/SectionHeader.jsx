import React from 'react';

export const SectionHeader = ({ eyebrow, title, description, align = 'center' }) => {
  const alignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center mx-auto';

  return (
    <div className={`max-w-2xl ${alignClass} space-y-4 mb-16`}>
      {eyebrow && (
        <span className="text-primary font-label-md text-label-md uppercase tracking-widest block">
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="font-headline-lg text-headline-lg text-on-surface">
          {title}
        </h2>
      )}
      {description && (
        <p className="text-body-md text-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  );
};
