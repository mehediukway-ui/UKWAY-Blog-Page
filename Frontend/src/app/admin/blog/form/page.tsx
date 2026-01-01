"use client";
import React, { useState } from "react";
import { Form, Input, Button, message, Select } from "antd";
import enUS from "antd/lib/locale/en_US"; // Import English language file for Ant Design
import { ConfigProvider } from "antd";
import { ImageInput } from "@/components/custominputs/ImageInput";
import { addBlog } from "@/api/blog/apis";
import dynamic from "next/dynamic";
// import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

const { Option } = Select;

interface BlogFormValues {
  title: string;
  country: string;
  images: string;
  content: string;
}

const modules = {
  toolbar: [
    [{ header: "1" }, { header: "2" }, { font: [] }],
    [{ size: [] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image", "video"],
    ["clean"],
  ],
};

const formats = [
  "header",
  "font",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "link",
  "image",
  "video",
];

const handleAddBlog = async (newBlog: any) => {
  try {
    const response = await addBlog(newBlog);
    // setUniversityId(response.id);
  } catch (error) {
    console.error("Error adding blog:", error);
  }
};

const BlogForm = () => {
  const [form] = Form.useForm<BlogFormValues>();
  const [content, setContent] = useState<string>("");
  const [hasValue, setHasValue] = useState(false);

  const onFinish = (values: any) => {
    const fileKey = Object.keys(values).find(
      (key) => values[key]?.file?.response
    );
    if (fileKey) {
      values[fileKey] = values[fileKey].file.response.url;
    }
    values.content = content;
    console.log("Form values:", values);
    handleAddBlog(values);
    message.success("Blog submitted successfully!");
    form.resetFields();
  };

  const regionOptions = ["UK", "USA", "Australia", "Canada", "Malta", "Dubai"];

  return (
    <div className="py-[40px] mx-auto">
      <ConfigProvider locale={enUS}>
        <Form
          form={form}
          onFinish={onFinish}
          layout="vertical"
          className="w-[90%] mx-auto  border-2 p-4"
        >
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: "Please enter the title" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Country"
            name="country"
            rules={[{ required: true, message: "Please select the country" }]}
          >
            <Select placeholder="Select country">
              {regionOptions.map((option) => (
                <Option key={option} value={option}>
                  {option}
                </Option>
              ))}
              <Option value="uk">UK</Option>
              <Option value="australia">Australia</Option>
              <Option value="canada">Canada</Option>
              <Option value="usa">USA</Option>
              <Option value="malta">Malta</Option>
              <Option value="dubai">Dubai</Option>
            </Select>
          </Form.Item>
          <div className="flex justify-left ">
            <ImageInput
              name={"blogImage"}
              label={"Blog Image"}
              rules={[{ required: true, message: "Please Upload an image!" }]}
              listType="picture-card"
              actionUrl="/blog/image"
              form={form}
              setHasValue={setHasValue}
            />
          </div>
          <Form.Item
            label="Content"
            name="content"
            rules={[
              { required: true, message: "Please enter the blog content" },
            ]}
          >
            <ReactQuill
              value={content}
              onChange={setContent}
              modules={modules}
              formats={formats}
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="bg-[#000080]">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </ConfigProvider>
    </div>
  );
};

export default BlogForm;
