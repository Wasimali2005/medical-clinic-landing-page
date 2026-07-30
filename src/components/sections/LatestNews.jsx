import React from 'react';
import { blogPostsData } from '../../data/blogPosts';
import { BlogCard } from '../ui/BlogCard';

export const LatestNews = () => {
  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 md:px-8 bg-white">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-14 gap-4">
          <div className="space-y-3">
            <span className="text-primary font-label-md text-xs sm:text-sm uppercase tracking-widest font-semibold">
              Health Hub
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl text-[#061d32] font-extrabold tracking-tight">
              Recent Health Insights
            </h2>
          </div>
          <a
            href="#booking"
            className="text-primary font-label-md text-sm flex items-center gap-1.5 hover:underline font-semibold"
          >
            View All Posts <span className="material-symbols-outlined text-lg">chevron_right</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogPostsData.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};
