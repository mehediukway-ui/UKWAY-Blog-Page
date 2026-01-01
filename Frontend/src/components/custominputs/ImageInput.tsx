import React, { useState } from "react";
import { Form, Upload } from "antd";
import { UploadListType } from "antd/es/upload/interface";

interface ImageInputProps {
  name: any;
  label: React.ReactNode | string;
  prefix?: React.ReactNode | string;
  placeholder?: string;
  className?: string;
  rules?: any; // Replace 'any' with appropriate type
  listType: UploadListType;
  actionUrl: string;
  form?: any;
  setHasValue?: any;
}

const ImageInput: React.FC<ImageInputProps> = ({
  name,
  label,
  rules, // Change type from 'any' to appropriate type
  listType,
  actionUrl,
}) => {
  const [fileList, setFileList] = useState<any[]>([]); // Explicitly type fileList as array of any

  const onChange = ({ fileList: newFileList }: any) => {
    console.log({ newFileList });
    const uploadedFile = newFileList.find((file: any) => !!file?.response?.url);
    if (uploadedFile) {
      console.log({ uploadedFile });
      setFileList([uploadedFile]);
      console.log(uploadedFile?.response?.url);
    } else {
      console.log(uploadedFile);
      setFileList(newFileList);
    }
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
    <Form.Item name={name} label={label} rules={rules}>
      <Upload
        action={`${process.env.NEXT_PUBLIC_BACKEND_URL}${actionUrl}`}
        listType={`${listType}`}
        fileList={fileList}
        onChange={onChange}
        // onPreview={onPreview}
        multiple={false}
      >
        {fileList.length < 1 && "Upload"}
      </Upload>
    </Form.Item>
  );
};

export { ImageInput };
