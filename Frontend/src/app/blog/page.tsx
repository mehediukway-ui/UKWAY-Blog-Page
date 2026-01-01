"use client";
import React, { useEffect, useState } from "react";
import { getBlogs, getBlogsCountry } from "@/api/blog/apis";
import BlogCard from "../../components/blog/blogcard";
import LatestNews from "@/components/blog/latest";
import Sidebar from "../../components/blog/sidebar";
import Link from "next/link";
import Loader from "@/components/loader/loader";

interface Blog {
  id: number;
  createdAt: string;
  title: string;
  blogImage: string;
}

interface BlogCardProps {
  blog: Blog;
}

const Blog = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [country, setCountry] = useState("");

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await getBlogs();
      setBlogs(res);
      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleClick = async (clickedCountry: string) => {
    setLoading(true);
    if (clickedCountry === "all") {
      fetchBlogs();
      setLoading(false);
      setCountry(clickedCountry);
      return;
    }
    try {
      const res = await getBlogsCountry(clickedCountry);
      setBlogs(res);
      setLoading(false);
      setCountry(clickedCountry);
    } catch (err) {
      console.log(err);
    }
  };

  const countries = [
    "uk",
    "usa",
    "australia",
    "canada",
    "malta",
    "dubai",
    "all",
  ];

  return (
    <>
      <LatestNews />
      <div className="overflow-x-hidden h-screen overflow-y-scroll mx-auto">
        <div className="my-4 flex mx-auto ml-8">
          {countries.map((item, index) => (
            <button
              key={index}
              className={`capitalize border-2 mx-1 rounded-md border-[#001580] px-8 font-semibold py-1 ${
                item === country ? "bg-[#001580] text-white" : "text-[#001580]"
              }`}
              onClick={() => handleClick(item)}
            >
              {item}
            </button>
          ))}
        </div>
        {loading && <Loader />}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 transition duration-300 ease-in">
          <div className="lg:col-span-3">
            {blogs.length > 0 ? (
              blogs.map((blog) => (
                <Link href={`/blog/${blog.id}`} key={blog.id}>
                  <BlogCard blog={blog} />
                </Link>
              ))
            ) : (
              <div className="flex justify-center min-h-[50vh] items-center">
                <img
                  src="/nodata.png"
                  alt="No data available"
                  className="h-80 "
                />
              </div>
            )}
          </div>
          <div className="lg:col-span-1 border-l-2 p-4 hidden lg:block">
            <Sidebar />
          </div>
        </div>
        <div className="lg:hidden p-4 mt-6">
          <Sidebar />
        </div>
      </div>
    </>
  );
};

export default Blog;
