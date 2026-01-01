import React from "react";
import { Table } from "antd";

interface VisaRequirement {
  key: string;
  visaType: string;
  forWhom: string;
  whenToApply: string;
  arrivalInUSA: string;
}

interface VisaRequirementsTableProps {
  data: VisaRequirement[];
  content: string;
}

const VisaRequirementsTable: React.FC<VisaRequirementsTableProps> = ({
  data,
  content,
}) => {
  const columns = [
    {
      title: "Type of student visa",
      dataIndex: "visaType",
      key: "visaType",
      align: "center" as const,
    },
    {
      title: "Who it's for",
      dataIndex: "forWhom",
      key: "forWhom",
      align: "center" as const,
    },
    {
      title: "When to Apply",
      dataIndex: "whenToApply",
      key: "whenToApply",
      align: "center" as const,
    },
    {
      title: "Arrival in the USA",
      dataIndex: "arrivalInUSA",
      key: "arrivalInUSA",
      align: "center" as const,
    },
  ];

  return (
    <div className="max-w-7xl">
      <h1 className="text-[30px] text-[#000080] font-semibold">
        Visa Requirements
      </h1>

      <Table
        dataSource={data}
        columns={columns}
        pagination={false}
        bordered
        className="mt-6"
      />
      <p className="py-4">{content}</p>
    </div>
  );
};

export default VisaRequirementsTable;
