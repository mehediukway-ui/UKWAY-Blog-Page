import React from "react";
import Scholarship from "../Scholarship";

const AusScholarship: React.FC = () => {
  const data = {
    title: "Get Scholarships to Study in Australia",
    content1:
      "From finding the best scholarships for you to helping you earn them, IDP Bangladesh is there to support you all throughout with the latest updates on various scholarship programs and how to avail them. In 2019, Australia authorities offered over 3,000 Australia Awards scholarships and short courses to students from over 55 countries.",
    content2:
      "Some common scholarships programs available to international students in Australia include:",
    content3:
      "1. Australia Awards: Funded by the Department of Education and the Australian Centre for International Agricultural Research (ACIAR) and the Department of Foreign Affairs (DFAT).",
    content4:
      "2. Australian Government Research and Training Program (AGRTP): Funded by the Australian Government, the scholarship covers tuition fee and health insurance of the student for up to 3 years.",
    content5:
      "3. Destination Australia: Aims to support international students to study in regional Australia to regionally develop tertiary education providers in Australia and provide a learning experience to its students.",
    content6: "Explore ",
  };

  return (
    <>
      <div className=" mb-6">
        <div className="mx-auto  lg:mx-0">
          <h2 className="text-4xl font-bold tracking-tight text-[#000080] sm:text-4xl">
            {data.title}
          </h2>
          <p className="mt-6 text-md leading-8 max-w-4xl">{data.content1}</p>
          <p className="mt-6 text-md leading-8 max-w-4xl">{data.content2}</p>
          <p className="mt-6 text-md leading-8 max-w-4xl">{data.content3}</p>
          <p className="mt-6 text-md leading-8 max-w-4xl">{data.content4}</p>
          <p className="mt-6 text-md leading-8 max-w-4xl">{data.content5}</p>
          <p className="mt-6 text-md leading-8 max-w-4xl">
            {data.content6}
            <a href="#link" className="text-blue-500">
              Scholarships in Australia!
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default AusScholarship;
