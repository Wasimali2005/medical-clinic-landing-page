import React from 'react';

export const TopInfoBar = () => {
  return (
    <div className="bg-inverse-surface text-surface py-2 px-margin-mobile md:px-gutter">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center font-label-md text-caption">
        <div className="flex gap-stack-md">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">call</span>
            <span>Emergency: 0800-123-456</span>
          </div>
          <div className="hidden sm:flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">mail</span>
            <span>info@medixaclinic.com</span>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1 md:mt-0">
          <span className="material-symbols-outlined text-[16px]">schedule</span>
          <span>Mon-Sat: 08:00 - 20:00</span>
        </div>
      </div>
    </div>
  );
};
