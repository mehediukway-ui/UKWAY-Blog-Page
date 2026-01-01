import React from "react";
import { Table } from "antd";

const StudyRequirementsTable: React.FC = () => {
  const data = [
    {
      key: "1",
      level: "University Foundation",
      englishRequirement: "UKVI IELTS 4.5 (4.0+ in all skills)",
      academicQualifications: "-",
    },
    {
      key: "2",
      level: "Bachelor's Degree",
      englishRequirement: "IELTS 6.5 (6.0+ in all skills)",
      academicQualifications:
        "Minimum 55% in 12th grade, up to 80%. Education gap may not exceed 2-3 years.",
    },
    {
      key: "3",
      level: "Pre-Master’s",
      englishRequirement: "IELTS 5.0 (5.0+ in all skills)",
      academicQualifications: "-",
    },
    {
      key: "4",
      level: "Master's Degree",
      englishRequirement: "IELTS 6.5 (6.0+ in all skills)",
      academicQualifications:
        "Minimum of 50% to 70% in Bachelor’s Degree. 10-15 years education Gap can be managed.",
    },
  ];

  const columns = [
    {
      title: "Level (Courses)",
      dataIndex: "level",
      key: "level",
    },
    {
      title: "English Requirement",
      dataIndex: "englishRequirement",
      key: "englishRequirement",
    },
    {
      title: "Academic Qualifications",
      dataIndex: "academicQualifications",
      key: "academicQualifications",
    },
  ];

  return (
    <div className="overflow-x-auto py-10">
      <p className="text-[36px] py-6 font-bold tracking-tight text-primaryColor sm:text-4xl">
        Minimum Requirements
      </p>
      <Table
        dataSource={data}
        columns={columns}
        pagination={false}
        className=" bg-white border border-gray-300 text-sm "
        bordered
      />
    </div>
  );
};

export default StudyRequirementsTable;
