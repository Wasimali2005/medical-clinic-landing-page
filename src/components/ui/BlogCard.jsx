import React from 'react';

export const BlogCard = ({ post }) => {
  const { category, date, readTime, title, excerpt, imageUrl, altText } = post;

  return (
    <article className="bg-surface rounded-xl overflow-hidden clinic-shadow group flex flex-col h-full border border-outline-variant">
      <div className="aspect-video relative overflow-hidden">
        <img
          src={imageUrl}
          alt={altText || title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-primary-container text-on-primary-container px-3 py-1 rounded-full font-label-md text-caption font-semibold">
          {category}
        </div>
      </div>
      <div className="p-8 space-y-4 flex flex-col flex-grow justify-between">
        <div className="space-y-3">
          <p className="text-caption text-on-surface-variant">
            {date} • {readTime}
          </p>
          <h3 className="font-headline-md text-headline-md leading-snug group-hover:text-primary transition-colors text-on-surface">
            {title}
          </h3>
          <p className="text-body-md text-on-surface-variant line-clamp-3">
            {excerpt}
          </p>
        </div>
        <div>
          <a
            href="#booking"
            className="inline-flex items-center text-primary font-label-md gap-2 group-hover:gap-3 transition-all pt-2 font-semibold"
          >
            Read Article <span className="material-symbols-outlined text-base">east</span>
          </a>
        </div>
      </div>
    </article>
  );
};
