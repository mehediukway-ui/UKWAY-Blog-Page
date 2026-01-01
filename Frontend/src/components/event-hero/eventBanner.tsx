import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

const Section2 = () => {
  return (
    <div className="mx-auto max-w-7xl pb-[40px] flex justify-center px-16">
      {/* First Column */}
      <div>
        <div className="text-2xl font-bold mb-4 text-blue-900">
          More than 100 students have registered already.
        </div>
        <br />

        <div className="text-lg font-bold mb-4 text-blue-900">
          Don’t miss out this opportunity!
        </div>
        <br />
        <ul className="list-disc list-inside">
          <li className="flex  mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path
                fill-rule="evenodd"
                d="M11.097 1.515a.75.75 0 01.589.882L10.666 7.5h4.47l1.079-5.397a.75.75 0 111.47.294L16.665 7.5h3.585a.75.75 0 010 1.5h-3.885l-1.2 6h3.585a.75.75 0 010 1.5h-3.885l-1.08 5.397a.75.75 0 11-1.47-.294l1.02-5.103h-4.47l-1.08 5.397a.75.75 0 01-1.47-.294l1.02-5.103H3.75a.75.75 0 110-1.5h3.885l1.2-6H5.25a.75.75 0 010-1.5h3.885l1.08-5.397a.75.75 0 01.882-.588zM10.365 9l-1.2 6h4.47l1.2-6h-4.47z"
                clip-rule="evenodd"
              />
            </svg>

            <span>Speak directly with the faculty.</span>
          </li>
          <li className="flex  mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path
                fill-rule="evenodd"
                d="M11.097 1.515a.75.75 0 01.589.882L10.666 7.5h4.47l1.079-5.397a.75.75 0 111.47.294L16.665 7.5h3.585a.75.75 0 010 1.5h-3.885l-1.2 6h3.585a.75.75 0 010 1.5h-3.885l-1.08 5.397a.75.75 0 11-1.47-.294l1.02-5.103h-4.47l-1.08 5.397a.75.75 0 01-1.47-.294l1.02-5.103H3.75a.75.75 0 110-1.5h3.885l1.2-6H5.25a.75.75 0 010-1.5h3.885l1.08-5.397a.75.75 0 01.882-.588zM10.365 9l-1.2 6h4.47l1.2-6h-4.47z"
                clip-rule="evenodd"
              />
            </svg>

            <span>
              Learn more about the universities.
            </span>
          </li>
          <li className="flex  mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path
                fill-rule="evenodd"
                d="M11.097 1.515a.75.75 0 01.589.882L10.666 7.5h4.47l1.079-5.397a.75.75 0 111.47.294L16.665 7.5h3.585a.75.75 0 010 1.5h-3.885l-1.2 6h3.585a.75.75 0 010 1.5h-3.885l-1.08 5.397a.75.75 0 11-1.47-.294l1.02-5.103h-4.47l-1.08 5.397a.75.75 0 01-1.47-.294l1.02-5.103H3.75a.75.75 0 110-1.5h3.885l1.2-6H5.25a.75.75 0 010-1.5h3.885l1.08-5.397a.75.75 0 01.882-.588zM10.365 9l-1.2 6h4.47l1.2-6h-4.47z"
                clip-rule="evenodd"
              />
            </svg>

            <span>Check your eligibility on-the-spot.</span>
          </li>
        </ul>
      </div>

      {/* Second Column */}
      <div className="mx-4 p-4">
        {/* Card 1 */}
        <div className="bg-[#001E52] p-4 rounded-lg mb-4">
          <img
            src="section/section2.png" // Replace with your actual image path
            alt="Card 1"
            className="h-16 w-16 mb-2 bg-white"
          />

          <p className="text-xl font-bold text-[#E8A404]">Ask questions!</p>
          <br />
          <p className="text-white">
            Ask questions! Get a better understanding of what the university has
            to offer.
          </p>
        </div>
        {/* Card 2 */}
        <br />
        <div className="bg-[#001E52] p-4 rounded-lg">
          <img
            src="section/section2.png" // Replace with your actual image path
            alt="Card 2"
            className="h-16 w-16 mb-2 bg-white"
          />
          <p className="text-xl font-bold text-[#E8A404]">
            Get personalised guidance!
          </p>
          <br />
          <p className="text-white">
            Ask scholarship and other job-related queries & more!
          </p>
        </div>
      </div>

      {/* Third Column */}
      <div className="">
        {/* First Icon */}
        <img
          src="section/hiw-down-arrow.svg" // Replace with your actual image path
          alt="Icon 1"
          className="h-32 w-32 mb-2 bg-white ml-8"
        />

        {/* Card */}
        <div className="bg-[#001E52] p-4 rounded-lg mb-4">
          <img
            src="section/icon4.png" // Replace with your actual image path
            alt="Card 1"
            className="h-16 w-16 mb-2 bg-white"
          />
          <p className="text-xl font-bold text-[#E8A404]">
            Your third section content
          </p>
          <br />
          <p className="text-white">
            Add your content here. You can include text, images, or any other
            elements.
          </p>
        </div>
        {/* Second Icon */}
        <img
          src="section/hiw-left-arrow.svg" // Replace with your actual image path
          alt="Icon 2"
          className="h-32 w-32 mb-2 bg-white ml-8"
        />
      </div>
    </div>
  );
};

export default Section2;
