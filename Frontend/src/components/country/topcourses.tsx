import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";

interface Data {
  title: string;
  subtitle: string;
  content: string[];
}

interface Props {
  data: Data;
}

const TopCourses: React.FC<Props> = ({ data }) => {
  return (
    <div className="relative isolate overflow-hidden bg-white py-10 w-full  rounded-2xl flex">
      <img
        src="/images/preloader-logo.png"
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />

      <div className="mx-auto  lg:mx-0">
        <h2 className="text-4xl font-semibold tracking-tight text-[#000080] sm:text-4xl">
          {data.title}
        </h2>
        <h3 className="mt-6 text-lg leading-8 ">{data.subtitle}</h3>

        <div className="mx-auto  lg:mx-0">
          <ul className="mt-6 text-lg leading-8 max-w-4xl">
            {data.content.map((course, index) => (
              <li key={index} className="flex items-center">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="text-[#001580] h-5 w-5 mr-2"
                />
                <span>{course}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TopCourses;
