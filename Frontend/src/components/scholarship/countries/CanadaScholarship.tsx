import React from "react";
import { Table } from "antd";
import Scholarship from "../Scholarship";

const CanadaScholarship: React.FC = () => {
  const data = {
    title: "Scholarships to study in the Canada",
    content:
      "Here are some popular government-funded scholarships available for Bangladeshi students to study in Canada:",
  };

  const scholarshipData = [
    [
      1,
      "Shastri Indo-Canadian Institute",
      "Offers various fellowships at different levels from graduate to post-doctorate and from research to training fellowships",
    ],
    [
      2,
      "Canadian Commonwealth Scholarship and Fellowship Plan",
      "This scheme identifies students with high intellect from Commonwealth countries applying to programs of advanced study and research at the Master’s and Ph.D. level",
    ],
    [
      3,
      "Ontario Graduate Scholarship Program",
      "This scholarship is for graduate students in a wide variety of disciplines.",
    ],
    [
      4,
      "Quebec Provincial Government Scholarship",
      "Research associateship is offered to master’s degree holders in engineering and Ph.D. holders in natural science or engineering disciplines",
    ],
    [
      5,
      "National Research Council of Canada (NRCC)",
      "This scholarship is for students studying in Quebec.",
    ],
    [
      6,
      "Ontario Trillium Scholarship",
      "First announced in November 2010 for doctoral students from around the world to study in Ontario",
    ],
    [
      7,
      "Partnership Grants by the Social Sciences and Humanities Research Council of Canada",
      "This scholarship is for Ph.D. candidates.",
    ],
    [
      8,
      "Banting Postdoctoral Fellowships",
      "This is offered by the Canadian government to international students to pursue postgraduate programs within natural science, social sciences, or healthcare research.",
    ],
    [
      9,
      "Vanier Canada Graduate Scholarships",
      "This scholarship is awarded by the Government of Canada to meritorious students who aspire to pursue a doctoral degree at a Canadian institution",
    ],
  ];

  // Define columns for Ant Design Table
  const columns = [
    { title: "ID", dataIndex: 0 },
    { title: "Scholarship Name", dataIndex: 1 },
    { title: "Description", dataIndex: 2 },
  ];

  return (
    <>
      <h2 className="text-2xl pt-10 font-bold tracking-tight text-[#000080] sm:text-4xl">
        {data.title}
      </h2>
      <p className="mt-6 text-md leading-8 max-w-4xl">{data.content}</p>

      <Table
        dataSource={scholarshipData}
        columns={columns}
        pagination={false}
        scroll={{ x: "max-content" }}
      />
    </>
  );
};

export default CanadaScholarship;
