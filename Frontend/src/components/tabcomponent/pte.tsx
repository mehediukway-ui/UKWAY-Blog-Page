import React, { useState } from "react";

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

  const handleTabClick = (tabId: any, event: any) => {
    event.preventDefault();
    setActiveTab(tabId);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto py-[40px]">
        <div className="bg-white p-6 rounded-lg">
          <p className="text-gray-900">
            {`The Pearson Test of English (PTE) is another respected English language proficiency test, particularly recognised for its computer-based format. Like the IELTS, the PTE evaluates an individual's ability to communicate effectively in English. It is accepted by a growing number of universities and colleges worldwide for admission purposes. The test covers listening, reading, writing, and speaking skills and employs advanced technology to provide accurate and quick results. Test-takers often find the PTE convenient due to its flexible test dates and rapid score reporting. Preparing for the PTE typically involves honing English language skills and becoming familiar with the computer-based testing environment.`}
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
                      <tr key={index} className="shadow-sm hover:bg-gray-200">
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
