import React, { useState } from "react";
import { Col, Form, Input, InputNumber, Row } from "antd";
import { ImageInput } from "../custominputs";

interface UniversityReviewFormProps {
  onSubmit: (values: any) => void;
}

const UniversityReviewForm: React.FC<UniversityReviewFormProps> = ({
  onSubmit,
}) => {
  const [form] = Form.useForm();
  const [hasValue, setHasValue] = useState(false);

  const onFinish = (values: any) => {
    console.log(values);
    // for image url upload
    const fileKey = Object.keys(values).find(
      (key) => values[key]?.file?.response
    );
    if (fileKey) {
      values[fileKey] = values[fileKey].file.response.url;
    }
    // for image url upload
    console.log(values);
    onSubmit(values);
    form.resetFields();
  };

  function onFinishFailed(errorInfo: any) {
    console.log(errorInfo);
  }

  return (
    <Form
      form={form}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      layout="vertical"
      className="space-y-2"
    >
      <Form.Item
        label="Student Name"
        name="studentName"
        rules={[{ required: true, message: "Please enter the student name!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Review"
        name="review"
        rules={[{ required: true, message: "Please enter the review!" }]}
      >
        <Input />
      </Form.Item>
      <ImageInput
        name={"studentImage"}
        label={"Student Image"}
        rules={[{ required: true, message: "Please Upload an image!" }]}
        listType="picture-circle"
        actionUrl="/review/image"
        form={form}
        setHasValue={setHasValue}
      />
      <Form.Item>
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 m-2 rounded-md"
          >
            Save
          </button>
        </div>
      </Form.Item>
    </Form>
  );
};

export default UniversityReviewForm;
