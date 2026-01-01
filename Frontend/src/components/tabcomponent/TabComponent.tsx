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
  { day: "Saturday", module: "Reading", time: "10:30 AM - 12:30 AM" },
];

const advancedBatch = [
  { day: "Friday", module: "Listening + Writing", time: "2:00 PM - 4:00 PM" },
  { day: "Saturday", module: "Speaking", time: "2:00 PM - 4:00 PM" },
  { day: "Saturday", module: "Reading", time: "10:00 AM - 12:30 AM" },
];
const pteData = [
  { day: "Friday", session: "Core Session", time: "10:30-12:30pm" },
  { day: "Saturday", session: "Core Session", time: "10:30-12:30pm" },
  {
    day: "Saturday",
    session: "Grammar & Pronunciation session",
    time: "4-6pm",
  },
  {
    day: "Tuesday",
    session: "Practice & Reinforcement session",
    time: "6:30-8:30pm",
  },
];
const TabsComponent = () => {
  const [activeTab, setActiveTab] = useState("tabs-home03");

  // const handleTabClick = (tabId) => {
  //   setActiveTab(tabId);
  // };
  const handleTabClick = (tabId:any, event:any) => {
    event.preventDefault(); // Prevents the default anchor link behavior
    setActiveTab(tabId);
    // Add logic to handle tab click if necessary
  };
  
  return (
    <>
    <div className="max-w-7xl mx-auto">

    
      <div className="bg-white p-6 rounded-lg  ">
        <h2 className="text-[30px] font-semibold text-blue-900 mb-4">
          About IELTS
        </h2>
        <div className="md:flex">

        <p className="text-gray-900 md:w-[50%] lg:w-[60%]">
          The International English Language Testing System (IELTS) is a
          globally recognized English language proficiency test used for
          academic and immigration purposes. It assesses a person&#39;s ability to
          understand, speak, read, and write in English. The test is widely
          accepted by universities, colleges, and immigration authorities in
          English-speaking countries. It consists of four sections: Listening,
          Reading, Writing, and Speaking. Preparing for the IELTS involves
          improving language skills, practicing test strategies, and becoming
          familiar with the format. Achieving a high IELTS score can open doors
          to study abroad opportunities and immigration options in
          English-speaking countries.
        </p>
        <img src="/images/ielts.png" className=" md:w-[50%] lg:w-[40%]"/>
        </div>
        <br />
      </div>
      <div className="bg-white px-[20px]">
        <h1 className="text-[30px] font-bold text-center text-blue-900">
          IELTS Routine
        </h1>
        <hr />
        <div className="flex pt-10">
          {/* Tabs navigation on the left */}
          <ul
            className="flex flex-col list-none pr-4"
            role="tablist"
            data-te-nav-ref
          >
            <li role="presentation" className="mb-4">
              <a
                href="#tabs-home03"
                className={`block border-x-0 border-b-2 border-t-0  text-[18px] font-semibold border-transparent px-7 pb-3.5 pt-4 text-xs   leading-tight ${
                  activeTab === "tabs-home03"
                    ? "text-primary text-[#000080] border-primary shadow rounded-sm"
                    : " hover:isolate hover:border-transparent hover:bg-neutral-100 focus:isolate focus:border-transparent"
                }`}
                data-te-toggle="pill"
                data-te-target="#tabs-home03"
                data-te-nav-active
                role="tab"
                aria-controls="tabs-home03"
                aria-selected={activeTab === "tabs-home03" ? "true" : "false"}
                onClick={(e) => handleTabClick("tabs-home03", e)}
                >
                Beginner Batch
              </a>
            </li>
            <li role="presentation" className="mb-4">
              <a
                href="#tabs-profile03"
                className={`block border-x-0 border-b-2 border-t-0  text-[18px] font-semibold border-transparent px-7 pb-3.5 pt-4 text-xs   leading-tight ${
                  activeTab === "tabs-profile03"
                    ? "text-primary text-[#000080] border-primary shadow rounded-sm"
                    : " hover:isolate hover:border-transparent hover:bg-neutral-100 focus:isolate focus:border-transparent"
                }`}
                data-te-toggle="pill"
                data-te-target="#tabs-profile03"
                role="tab"
                aria-controls="tabs-profile03"
                aria-selected={
                  activeTab === "tabs-profile03" ? "true" : "false"
                }
                onClick={(e) => handleTabClick("tabs-profile03", e)}
                >
                Intermediate Batch
              </a>
            </li>
            <li role="presentation" className="mb-4">
              <a
                href="#tabs-messages03"
                className={`block border-x-0 border-b-2 border-t-0  text-[18px] font-semibold border-transparent px-7 pb-3.5 pt-4 text-xs   leading-tight ${
                  activeTab === "tabs-messages03"
                    ? "text-primary text-[#000080] border-primary shadow rounded-sm"
                    : " hover:isolate hover:border-transparent hover:bg-neutral-100 focus:isolate focus:border-transparent"
                }`}
                data-te-toggle="pill"
                data-te-target="#tabs-messages03"
                role="tab"
                aria-controls="tabs-messages03"
                aria-selected={
                  activeTab === "tabs-messages03" ? "true" : "false"
                }
                onClick={(e) => handleTabClick("tabs-messages03", e)}

              >
                Advance Batch
              </a>
            </li>
          </ul>

          {/* Tabs content on the right */}
          <div className=" flex-grow border-l-2 pl-4">
            <div
              className={`${
                activeTab === "tabs-home03"
                  ? "block opacity-100"
                  : "hidden opacity-0"
              } transition-opacity duration-150 ease-linear`}
              id="tabs-home03"
              role="tabpanel"
              aria-labelledby="tabs-home-tab03"
              data-te-tab-active
            >
              <table className="bg-white rounded-lg shadow-md mt-4 w-full">
                <thead className="bg-gray-100">
                  <tr className="text-[20px]">
                    <th className="text-left py-2 px-3">Day</th>
                    <th className="text-left py-2 px-3">Module</th>
                    <th className="text-left py-2 px-3">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {beginnerBatch.map((row, index) => (
                    <tr
                      key={index}
                      className="shadow-sm hover:bg-gray-200"
                    >
                      <td className="py-2 px-3">{row.day}</td>
                      <td className="py-2 px-3">{row.module}</td>
                      <td className="py-2 px-3">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              className={`${
                activeTab === "tabs-profile03"
                  ? "block opacity-100"
                  : "hidden opacity-0"
              } transition-opacity duration-150 ease-linear`}
              id="tabs-profile03"
              role="tabpanel"
              aria-labelledby="tabs-profile-tab03"
            >
              <table className="bg-white rounded-lg shadow-md mt-4 w-full">
              <thead className="bg-gray-100">
                  <tr className="text-[20px]">
                    <th className="text-left py-2 px-3">Day</th>
                    <th className="text-left py-2 px-3">Module</th>
                    <th className="text-left py-2 px-3">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {intermediateBatch.map((row, index) => (
                    <tr
                    key={index}
                    className="shadow-sm hover:bg-gray-200"
                  >
                      <td className="py-2 px-3">{row.day}</td>
                      <td className="py-2 px-3">{row.module}</td>
                      <td className="py-2 px-3">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              className={`${
                activeTab === "tabs-messages03"
                  ? "block opacity-100"
                  : "hidden opacity-0"
              } transition-opacity duration-150 ease-linear`}
              id="tabs-messages03"
              role="tabpanel"
              aria-labelledby="tabs-messages-tab03"
            >
              <table className="bg-white rounded-lg shadow-md mt-4 w-full">
              <thead className="bg-gray-100">
                  <tr className="text-[20px]">
                    <th className="text-left py-2 px-3">Day</th>
                    <th className="text-left py-2 px-3">Module</th>
                    <th className="text-left py-2 px-3">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {advancedBatch.map((row, index) => (
                     <tr
                     key={index}
                     className="shadow-sm hover:bg-gray-200"
                   >
                      <td className="py-2 px-3">{row.day}</td>
                      <td className="py-2 px-3">{row.module}</td>
                      <td className="py-2 px-3">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg pt-24">
        <h2 className="text-[30px] font-semibold text-blue-900 mb-4">
        About PTE
        </h2>
        <p className="text-gray-900">
              The Pearson Test of English (PTE) is another respected English
              language proficiency test, particularly recognized for its
              computer-based format. Like the IELTS, the PTE evaluates an
              individual&#39;s ability to communicate effectively in English. It is
              accepted by a growing number of universities and colleges
              worldwide for admission purposes. The test covers listening,
              reading, writing, and speaking skills and employs advanced
              technology to provide accurate and quick results. Test-takers
              often find the PTE convenient due to its flexible test dates and
              rapid score reporting. Preparing for the PTE typically involves
              honing English language skills and becoming familiar with the
              computer-based testing environment.
            </p>
        <br />
      </div>
      <div className="bg-white px-[20px]">
        <h1 className="text-[30px] font-bold text-center text-blue-900">
          PTE Routine
        </h1>
        <hr />
        <div className="flex pt-10">
          {/* Tabs navigation on the left */}
          <ul
            className="flex flex-col list-none pr-4"
            role="tablist"
            data-te-nav-ref
          >
   
            <li role="presentation" className="mb-4">
              <a
                href="#tabs-messages03"
                className="block border-x-0 border-b-2 text-primary text-[#000080] border-primary shadow rounded-sm border-t-0  text-[18px] font-semibold border-transparent px-7 pb-3.5 pt-4 text-xs   leading-tight"
                data-te-toggle="pill"
                data-te-target="#tabs-messages03"
                role="tab"
                aria-controls="tabs-messages03"
             

              >
                Current Batch
              </a>
            </li>
          </ul>

          {/* Tabs content on the right */}
          <div className=" flex-grow border-l-2 pl-4">
            <div
              className={`
                
              } transition-opacity duration-150 ease-linear`}
              id="tabs-home03"
              role="tabpanel"
              aria-labelledby="tabs-home-tab03"
              data-te-tab-active
            >
                <table className="bg-white rounded-lg shadow-md mt-4 w-full">
                <thead className="bg-gray-100">
                  <tr className="text-[20px]">
                          <th className="text-left py-2 px-3">Day</th>
                          <th className="text-left py-2 px-3">Session</th>
                          <th className="text-left py-2 px-3">Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pteData.map((row, index) => (
                          <tr
                          key={index}
                          className="shadow-sm hover:bg-gray-200"
                        >
                            <td className="py-2 px-3">{row.day}</td>
                            <td className="py-2 px-3">{row.session}</td>
                            <td className="py-2 px-3">{row.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
             
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default TabsComponent;
