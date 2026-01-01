import React, { useEffect, useState } from "react";
import Link from "next/link"; // Import Link from react-router-dom
import { getBlogs } from "@/api/blog/apis";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Blog {
  id: string;
  title: string;
  pinned: boolean;
}

const Blog: React.FC = () => {
  const [pinnedBlogs, setPinnedBlogs] = useState<Blog[]>([]);

  const fetchBlogs = async () => {
    try {
      const res = await getBlogs();
      console.log("res", res);

      const pinned = res.filter((blog: any) => blog.pinned === true);
      setPinnedBlogs(pinned);
      console.log("pinned", pinned);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <>
      <div className=" ">
        <div className=" flex-col">
          <span className="text-white bg-[#001580] px-4 py-2 mb-4 mr-4">
            Important News
          </span>
        </div>
        <div className="py-3">
          {pinnedBlogs.map((blog) => (
            <div key={blog?.id} className="flex  flex-col mb-2">
              {/* Use Link component for navigation */}
              <Link href={`/blog/${blog.id}`}>
                <div className="flex  gap-x-2">
                  <p className="text-md font-semibold text-[#001580]">
                    {blog?.title}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;
