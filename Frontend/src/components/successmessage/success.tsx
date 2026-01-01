import React from "react";
import { Result, Button } from "antd";
import { PhoneOutlined, EnvironmentOutlined } from "@ant-design/icons";

interface PageProps {
  message: string;
  description: string;
  phoneNumber: string;
  address: string;
}

const MyPage: React.FC<PageProps> = ({
  message,
  description,
  phoneNumber,
  address,
}) => {
  return (
    <div className="flex justify-center">
      <Result
        status="success"
        title={<h1 style={{ fontSize: "2rem" }}>{message}</h1>}
        subTitle={
          <p style={{ fontSize: "1rem", margin: "10px" }}>{description}</p>
        }
        extra={[
          <div key="contact-info" className="flex flex-col items-center">
            <p style={{ fontSize: "1.2rem" }} className="mx-3 mb-3">
              If you need immediate assistance, you can also{" "}
            </p>
            <Button
              key="phone-button"
              type="primary"
              href={`tel:${phoneNumber}`}
              icon={<PhoneOutlined />}
              size="large"
              style={{ marginBottom: "10px" }}
            >
              {phoneNumber}
            </Button>
            <span className="mb-[10px] text-lg">or</span>
            <a
              key="map-button"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                address
              )}`}
              className="bg-green-500 p-2 cursor-pointer hover:bg-green-600 text-white rounded-md"
            >
              {address}
            </a>
          </div>,
        ]}
      />
    </div>
  );
};

export default MyPage;
