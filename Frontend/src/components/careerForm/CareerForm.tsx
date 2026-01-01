import React, { useState } from "react";
import { Form, Input, Button, Upload } from "antd";
import axios from "@/utils/axios";
import { UploadOutlined } from "@ant-design/icons";
import path from "path";

const ExpertGuidance = () => {
  const [form] = Form.useForm();
  const [formData, setFormData] = useState<any>({
    fullName: "",
    email: "",
    phone: "",
  });

  const onFinish = async (values: any) => {
    console.log("Received values of form:", values);
    setFormData({
      ...formData,
      filename: values?.cv?.file?.name,
      path: values?.cv?.file?.response?.path,
    });
    values.filename = values?.cv?.file?.name;
    values.path = values?.cv?.file?.response?.path;
    try {
      const res = await axios.post("/userform/career", { userform: values });
      console.log("Form submitted successfully:", res);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prevData: any) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="to-secondary relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <div className="w-full p-6 rounded-md shadow-lg lg:max-w-md md:max-w-xl bg-white">
        <div className=" sm:mx-auto sm:w-full sm:max-w-md">
          <div className="space-y-4">
            <div className="flex-col">
              <h1 className=" text-left sm:text-center text-[#001580] text-2xl font-bold">
                {"We need your expertise"}
              </h1>
            </div>
            <Form
              form={form}
              layout="vertical"
              name="expert_guidance_form"
              initialValues={{ modifier: "public" }}
              onFinish={onFinish}
              onFinishFailed={onFinishFailed}
            >
              <Form.Item
                className="w-full"
                name="fullName"
                label={<span className="">Full Name</span>}
                rules={[
                  {
                    required: true,
                    message: "Please input your full name",
                  },
                ]}
              >
                <Input
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={"h-12"}
                  size="large"
                  name="fullName"
                  onChange={handleInputChange}
                />
              </Form.Item>

              <Form.Item
                className="w-full"
                name="email"
                label={<span className="">Email</span>}
                rules={[
                  {
                    required: true,
                    message: "Please input your email",
                  },
                  {
                    type: "email",
                    message: "Please enter a valid email",
                  },
                ]}
              >
                <Input
                  autoComplete="email"
                  placeholder="Enter your email"
                  className={"h-12"}
                  size="large"
                  name="email"
                  onChange={handleInputChange}
                />
              </Form.Item>

              <Form.Item
                className="w-full"
                name="phone"
                label={<span className="">Phone</span>}
                rules={[
                  {
                    required: true,
                    message: "Please input your phone number",
                  },
                ]}
              >
                <Input
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  className={"h-12"}
                  size="large"
                  name="phone"
                  onChange={handleInputChange}
                />
              </Form.Item>

              <Form.Item
                className="w-full"
                name="cv"
                label={<span className="">Attach your CV</span>}
                rules={[
                  {
                    required: true,
                    message: "Please input your phone number",
                  },
                ]}
              >
                <Upload
                  action={"http://localhost:4000/api/userform/image"}
                  multiple={false}
                >
                  <Button size="large" icon={<UploadOutlined />}>
                    Click to Upload
                  </Button>
                </Upload>
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="rounded-[8px] p-6 flex items-center justify-center bg-[#001580] text-white text-[16px] cursor-pointer w-full"
                >
                  Join Our Team
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertGuidance;
