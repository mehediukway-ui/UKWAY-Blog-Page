import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt } from "@fortawesome/free-solid-svg-icons";
import { getBlogs } from "@/api/blog/apis";
import Marquee from "react-fast-marquee";

interface Blog {
  id: number;
  country: string;
  title: string;
}

const LatestNews: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await getBlogs();
      setBlogs(res);
    } catch (err) {
      console.log(err);
    }
  };

  const breakingNews = blogs.slice(0, 3);

  return (
    <div className="border-2">
      <div className="flex items-center px-4 py-4">
        <h2 className="text-2xl font-bold whitespace-nowrap text-[#001580] flex items-center pr-2 border-r-2 capitalize">
          Latest News: <FontAwesomeIcon icon={faBolt} className="ml-2" />
        </h2>
        <Marquee direction="left" style={{ scrollBehavior: "smooth" }}>
          {breakingNews?.map((blog) => (
            <span key={blog.id} className="pr-4 capitalize">
              <strong className="bg-[#ff0000] text-white rounded-md  py-2 px-4">
                {blog.country}
              </strong>{" "}
              <span className="text-lg">- {blog.title}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default LatestNews;
