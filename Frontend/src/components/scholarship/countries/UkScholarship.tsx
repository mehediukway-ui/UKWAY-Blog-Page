import React from "react";
import { Table } from "antd";
import Scholarship from "../Scholarship";

const UkScholarship: React.FC = () => {
  const data = {
    title: "Scholarships to study in the UK",
    subtitle:
      "The amount of money available and the type of award varies between institutions. Certain research programs may provide up to 100% of the tuition fee besides covering a part of your living expenditures.",
    content:
      "Here are some popular government scholarship programs you can apply to study in the UK as a Bangladeshi student:",
  };

  const scholarshipData = [
    {
      key: 1,
      name: "Chevening Scholarship",
      description:
        "Supports talented professionals who have shown prior leadership skills and exceptional performance in their respective fields. With Chevening, you can apply for a scholarship or fellowship, the selection of which is done by the high commission and British embassies.",
    },
    {
      key: 2,
      name: "Commonwealth Scholarship and Fellowship",
      description:
        "The commonwealth scholarship aims to give international students from commonwealth countries a chance to pursue postgraduate degrees in the UK. Basically, the scholarship scheme caters to students from commonwealth nations to study in the UK.",
    },
    {
      key: 3,
      name: "GREAT Scholarship",
      description:
        "This scholarship is jointly funded by the UK Government’s GREAT Britain Campaign and the British Council under the Study UK campaign. This program includes 99 postgraduate scholarships from 36 UK universities in a variety of subjects. However, for Bangladeshi students, 12 of the UK higher education institutions are offering 13 postgraduate scholarships.",
    },
    {
      key: 4,
      name: "Scotland Saltire Scholarships",
      description:
        "Scotland’s Saltire Scholarships is a scholarship program of the Scottish Government in collaboration with Scottish universities offered in the areas of creative industries, technology, science, medical sciences, healthcare, and renewable and clean energy.",
    },
  ];

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      style: { color: "#001580", background: "#F0F8FF" }, // Header cell background color
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      style: { color: "#333", background: "#F5F5F5" }, // Data table row background color
    },
  ];

  return (
    <>
      <div className="mx-auto pb-3 lg:mx-0">
        <h2 className="text-4xl font-bold tracking-tight text-[#000080] sm:text-4xl">
          {data.title}
        </h2>
        <p className="mt-6 text-md leading-8 max-w-4xl">{data.subtitle}</p>
        <p className="mt-6 text-md leading-8 max-w-4xl font-semibold">
          {data.content}
        </p>
      </div>
      <Table
        dataSource={scholarshipData}
        columns={columns}
        pagination={false}
        scroll={{ x: true }}
        bordered
        // Adjust border color here
      />
    </>
  );
};

export default UkScholarship;
