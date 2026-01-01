import React, { useState } from "react";

const beginnerBatch = [
  { day: "Tuesday", module: "Listening + Writing", time: "9:00 AM - 10:30 AM" },
  { day: "Friday", module: "Speaking", time: "9:00 AM - 10:30 AM" },
  { day: "Saturday", module: "Reading", time: "9:00 AM - 10:30 AM" },
];

const intermediateBatch = [
  {
    day: "Tuesday",
    module: "Listening + Writing",
    time: "10:30 AM - 12:30 PM",
  },
  { day: "Friday", module: "Speaking", time: "10:30 AM - 12:30 PM" },
  { day: "Saturday", module: "Reading", time: "10:30 AM - 12:30 PM" },
];

const advancedBatch = [
  { day: "Friday", module: "Listening + Writing", time: "2:00 PM - 4:00 PM" },
  { day: "Saturday", module: "Speaking", time: "2:00 PM - 4:00 PM" },
  { day: "Saturday", module: "Reading", time: "10:00 AM - 12:30 PM" },
];

const TabsComponent = () => {
  const [activeTab, setActiveTab] = useState("beginner");

  const handleTabClick = (tabId: any) => {
    setActiveTab(tabId);
  };

  return (
    <div className="max-w-7xl mx-auto py-12">
      <div className="bg-white p-6 rounded-lg">
        <div className="md:flex">
          <p className="text-gray-900 md:w-[50%] lg:w-[60%]">
            {`The International English Language Testing System (IELTS) is a globally recognised English language proficiency test used for academic and immigration purposes. It assesses an individual's ability to understand, speak, read, and write in English. The test is widely accepted by universities, colleges, and immigration authorities in English-speaking countries. It consists of four sections: Listening, Reading, Writing, and Speaking. Preparing for the IELTS involves improving language skills, practising test strategies, and becoming familiar with the format. Achieving a high IELTS score can open doors to study abroad opportunities and immigration options in English-speaking countries.`}
          </p>
          <img
            src="/images/ielts.png"
            alt="IELTS"
            className="md:w-[50%] lg:w-[40%]"
          />
        </div>
      </div>
      <div className="bg-white px-4 pt-8">
        <h1 className="text-3xl font-bold text-center text-blue-900">
          IELTS Routine
        </h1>
        <hr className="my-4" />
        {/* Tabs navigation on top */}
        <div className="flex justify-center">
          <ul className="flex border-b">
            <li className="mr-6">
              <button
                onClick={() => handleTabClick("beginner")}
                className={`py-2 px-4 text-lg font-semibold focus:outline-none ${
                  activeTab === "beginner"
                    ? "border-b-2 border-primary text-primary bg-[#5046E5] text-white"
                    : ""
                }`}
              >
                Beginner Batch
              </button>
            </li>
            <li className="mr-6">
              <button
                onClick={() => handleTabClick("intermediate")}
                className={`py-2 px-4 text-lg font-semibold focus:outline-none ${
                  activeTab === "intermediate"
                    ? "border-b-2 border-primary text-primary bg-[#5046E5] text-white"
                    : ""
                }`}
              >
                Intermediate Batch
              </button>
            </li>
            <li>
              <button
                onClick={() => handleTabClick("advanced")}
                className={`py-2 px-4 text-lg font-semibold focus:outline-none ${
                  activeTab === "advanced"
                    ? "border-b-2 border-primary text-primary bg-[#5046E5] text-white"
                    : ""
                }`}
              >
                Advanced Batch
              </button>
            </li>
          </ul>
        </div>
        {/* Tab content */}
        <div className="mt-8">
          {activeTab === "beginner" && (
            <table className="w-full bg-white rounded-lg shadow-md">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-3">Day</th>
                  <th className="py-2 px-3">Module</th>
                  <th className="py-2 px-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {beginnerBatch.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-200">
                    <td className="py-2 px-3">{row.day}</td>
                    <td className="py-2 px-3">{row.module}</td>
                    <td className="py-2 px-3">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {activeTab === "intermediate" && (
            <table className="w-full bg-white rounded-lg shadow-md">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-3">Day</th>
                  <th className="py-2 px-3">Module</th>
                  <th className="py-2 px-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {intermediateBatch.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-200">
                    <td className="py-2 px-3">{row.day}</td>
                    <td className="py-2 px-3">{row.module}</td>
                    <td className="py-2 px-3">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {activeTab === "advanced" && (
            <table className="w-full bg-white rounded-lg shadow-md">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-3">Day</th>
                  <th className="py-2 px-3">Module</th>
                  <th className="py-2 px-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {advancedBatch.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-200">
                    <td className="py-2 px-3">{row.day}</td>
                    <td className="py-2 px-3">{row.module}</td>
                    <td className="py-2 px-3">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default TabsComponent;
