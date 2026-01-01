"use client";
import axios from "axios";
import React, { useState, useEffect } from "react";
import Loader from "../loader/loader";
import ImageDisplay from "../image/ImageDisplay";
import ReactHtmlParser from "react-html-parser";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";

interface Block {
  key: string;
  text: string;
  type: string;
  depth: number;
  inlineStyleRanges: { offset: number; length: number; style: string }[];
  entityRanges: any[]; // You can replace 'any' with specific type if you know the structure
  data: any; // You can replace 'any' with specific type if you know the structure
}

interface Content {
  blocks: Block[];
  entityMap: any; // You can replace 'any' with specific type if you know the structure
}

const BlogDetailsPage = ({ params }: any) => {
  const [blogData, setBlogData] = useState(null);
  console.log(params);
  const { id } = params;
  const html = (raw: string) => {
    const html1 = raw;
    return html1; // Wrap the HTML string in an object
  };

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await axios.get(
          process.env.NEXT_PUBLIC_BACKEND_URL + `/blog/${id}`
        );
        const fetchedBlogData = response.data;

        console.log(fetchedBlogData);
        setBlogData(fetchedBlogData);
      } catch (error) {
        console.error("Error fetching blog data:", error);
        setBlogData(null);
      }
    };

    if (!blogData) {
      fetchBlogData();
    }
  }, [blogData, id]);

  if (!blogData) {
    return <Loader />;
  }
  // Original date string
  const originalDateString: string = blogData["createdAt"];

  // Parse the original date string into a Date object
  const originalDate: Date = new Date(originalDateString);

  // Define options for formatting the date
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true, // Use 12-hour format
  };

  // Format the date using the specified options
  const formattedDate: string = originalDate.toLocaleDateString(
    "en-US",
    options
  );

  console.log(formattedDate); // Output: "February 4, 2024 2:57 PM"

  return (
    <>
      <div className="overflow-hidden lg:mx-6">
        <div className="border  rounded-md">
          <ImageDisplay
            url={`/blog/download/${blogData["blogImage"]}`}
            className={" w-full h-[400px]  object-cover "}
          />
        </div>
        <div className="text-2xl capitalize font-semibold pb-1 mt-6">
          {blogData["title"]}
        </div>
        <div className="text-gray flex items-center pb-2">
          <FontAwesomeIcon icon={faClock} className="mr-3 text-[#001580]" />
          {formattedDate}
        </div>
        <div className="flex-grow bg-[#001580]  h-[2px]"></div>

        {/* <div dangerouslySetInnerHTML={{ __html: (blogData["content"]) }} /> */}
        <div className="leading-8">{ReactHtmlParser(blogData["content"])}</div>
      </div>
    </>
  );
};

export default BlogDetailsPage;
