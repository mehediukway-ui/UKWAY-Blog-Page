import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

import ImageDisplay from "../image/ImageDisplay";

interface Blog {
  id: number;
  createdAt: string;
  title: string;
  blogImage: string;
}

interface BlogCardProps {
  blog: Blog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  const formatDate = (dateString: string | number | Date) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white m-8 flex items-center shadow-md rounded-md overflow-hidden border-2 border-transparent hover:border-[#001580] ">
      <ImageDisplay
        url={`/blog/download/${blog.blogImage}`}
        className=" h-40 w-40 object-cover hover:scale-110 transition duration-200"
      />
      <div className="p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{blog.title}</h2>
          <p className="text-sm text-gray-600 mb-2">
            {formatDate(blog.createdAt)} by Rajib Hasan{" "}
            <FontAwesomeIcon icon={faUser} className="ml-1" />
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
