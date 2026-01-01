"use client";
import React, { useEffect, useState } from "react";

import { Button, Popconfirm, Space, Table } from "antd";
import { useRouter } from "next/navigation";
import { deleteUniversity, getAllUniversity } from "@/api/university/universityApi";

interface UniversityAntdTableProps {
  handleUniversityEdit: (record: any) => void;
}

const UniverstiyAntdTable: React.FC<UniversityAntdTableProps> = ({
  handleUniversityEdit,
}) => {
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);

  async function handleDelete(record: any): Promise<void> {
    console.log(record);
    await deleteUniversity(record.id);
    await fetchUniversity();
  }

  async function handleEdit(record: any) {
    console.log(record);
    handleUniversityEdit(record);
  }

  function handleDetails(record: any): void {
    router.push(`/universityDetails/${record.id}`);
  }

  const columns: any = [
    {
      title:"Sl",
      dataIndex:"id",
      key:"id",
    },
    {
      title: "Country",
      dataIndex: "countryName",
      key: "country",
    },
    {
      title: "University",
      dataIndex: "universityName",
      key: "universityName",
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button onClick={() => handleDetails(record)}>Details</Button>
          <Button onClick={() => handleEdit(record)}>Edit</Button>
          <Popconfirm
            title="Are you sure you want to delete this item?"
            onConfirm={() => handleDelete(record)}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ danger: true }}
          >
            <Button type="primary" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const fetchUniversity = async () => {
    try {
      const res = await getAllUniversity();
      setBlogs(res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUniversity();
  }, []);

  return (
    <div className="h-screen overflow-y-scroll mx-auto flex flex-col  p-2 ">
      <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor text-left flex justify-center">
        University List
      </p>
      <Table columns={columns} dataSource={blogs} />
    </div>
  );
};

export default UniverstiyAntdTable;
