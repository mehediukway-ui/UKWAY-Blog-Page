import React from "react";
import { Table, Typography } from "antd";

const { Title, Paragraph } = Typography;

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
    <div>
      <h2 className="text-4xl mt-10 font-bold tracking-tight text-[#000080] sm:text-4xl">
        Study Requirement
      </h2>{" "}
      <Paragraph className="py-3">
        Here are the study requirements for various academic levels:
      </Paragraph>
      <div className="overflow-x-auto">
        <Table
          dataSource={data}
          columns={columns}
          pagination={false}
          bordered
          className="bg-white border border-gray-300 text-sm"
        />
      </div>
    </div>
  );
};

export default StudyRequirementsTable;
