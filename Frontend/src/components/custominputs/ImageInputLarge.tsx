import React, { useState } from "react";
import { Form, Upload } from "antd";
import "./antUpload.css";

interface ImageInputProps {
  name: string;
  label: React.ReactNode | string;
  prefix?: React.ReactNode | string;
  placeholder?: string;
  className?: string;
  rules?: any;
}

const ImageInputLarge: React.FC<ImageInputProps> = ({ name, label, rules }) => {
  const [fileList, setFileList] = useState([]);
  const onChange = ({ fileList: newFileList }: any) => {
    setFileList(newFileList);
  };
  const onPreview = async (file: any) => {
    let src = file.url;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj);
        reader.onload = () => resolve(reader.result);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
      className="large-preview"
    >
      <Upload
        action="http://localhost:4000/api/auth/image"
        listType="picture-card"
        fileList={fileList}
        onChange={onChange}
        onPreview={onPreview}
        multiple={false}
        className="large-preview"
        rootClassName="large-preview"
      >
        {fileList.length < 1 && <div className="">Upload</div>}
      </Upload>
    </Form.Item>
  );
};

export { ImageInputLarge };
