"use client";
import { deleteBlog, getBlogs, updateBlogs } from "@/api/blog/apis";
import React, { useEffect, useState } from "react";

import { Button, Checkbox, Popconfirm, Space, Table, Tag } from "antd";
import type { TableProps } from "antd";
import moment from "moment";
import { useRouter } from "next/navigation";

const Blog: React.FC = () => {
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);

  interface DataType {
    pinned: boolean | undefined;
    id: string;
    key: string;
    country: string;
    title: string;
    createdAt: string;
  }

  async function handleCheckboxChange(record: any): Promise<void> {
    console.log(record);
    await updateBlogs(record.id, { pinned: !record.pinned });
    await fetchBlogs();
  }

  async function handleDelete(record: any): Promise<void> {
    console.log(record);
    await deleteBlog(record.id);
    await fetchBlogs();
  }

  function handleDetails(record: any): void {
    router.push(`/blog/${record.id}`);
  }

  const columns: TableProps<DataType>["columns"] = [
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => <div>{moment(text).format("DD MMMM YYYY")}</div>,
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Pin",
      key: "select",
      render: (_, record) => (
        <Checkbox
          onChange={() => handleCheckboxChange(record)}
          checked={record.pinned}
        />
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Popconfirm
            title="Are you sure you want to delete this item?"
            onConfirm={() => handleDelete(record)}
            okText="Yes"
            cancelText="No"
          >
            <Button>Delete</Button>
          </Popconfirm>
          <Button onClick={() => handleDetails(record)}>Details</Button>
        </Space>
      ),
    },
  ];

  const fetchBlogs = async () => {
    try {
      const res = await getBlogs();
      setBlogs(res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="h-screen overflow-y-scroll mx-auto flex flex-col  p-2 ">
      <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor text-left flex justify-center">
        Blog List
      </p>
      <Table columns={columns} dataSource={blogs} />
    </div>
  );
};

export default Blog;
