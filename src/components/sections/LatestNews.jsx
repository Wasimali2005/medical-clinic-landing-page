import React from 'react';
import { blogPostsData } from '../../data/blogPosts';
import { BlogCard } from '../ui/BlogCard';

export const LatestNews = () => {
  return (
    <section className="py-section-padding px-margin-mobile md:px-gutter bg-surface-container-low">
      <div className="max-w-container-max mx-auto">
        <div className="flex justify-between items-end mb-16 gap-4">
          <div className="space-y-4">
            <span className="text-primary font-label-md text-label-md uppercase tracking-widest font-semibold">
              Health Hub
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
              Recent Health Insights
            </h2>
          </div>
          <a
            href="#booking"
            className="text-primary font-label-md text-label-md flex items-center gap-2 hover:underline font-semibold"
          >
            View All Posts <span className="material-symbols-outlined">chevron_right</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {blogPostsData.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};
