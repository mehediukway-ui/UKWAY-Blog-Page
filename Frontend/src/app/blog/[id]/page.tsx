"use client";

import useUniversity from "@/api/university/useUniversity";
import BlogDetailsPage from "@/components/blog/blogDetails";
import RecentPosts from "@/components/blog/sidebar";
import React from "react";

function Home({ params }: { params: { id: string } }) {
  return (
    <div className="bg-white py-24 sm:py-16  max-w-7xl mx-auto">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
          {/* Blog Details Section */}
          <div className="col-span-3 lg:col-span-3">
            <BlogDetailsPage params={params} />
          </div>

          {/* Recent Posts Section */}
          <div className="hidden  lg:block col-span-1">
            <RecentPosts />
          </div>
        </div>

        {/* Recent Posts Section (for smaller screens) */}
        <div className="lg:hidden  mt-20">
          <RecentPosts />
        </div>
      </div>
    </div>
  );
}

export default Home;
