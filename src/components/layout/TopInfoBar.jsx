import React from 'react';

export const TopInfoBar = () => {
  return (
    <div className="bg-inverse-surface text-surface py-2 px-margin-mobile md:px-gutter">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center font-label-md text-caption">
        <div className="flex gap-stack-md">
          <a
            href="https://wa.me/923374005515"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">call</span>
            <span>Emergency / WhatsApp: 03374005515</span>
          </a>
          <a
            href="mailto:info@tech4edges.com"
            className="hidden sm:flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">mail</span>
            <span>info@tech4edges.com</span>
          </a>
        </div>
        <div className="flex items-center gap-1 mt-1 md:mt-0">
          <span className="material-symbols-outlined text-[16px]">schedule</span>
          <span>Mon-Sat: 08:00 - 20:00</span>
        </div>
      </div>
    </div>
  );
};
