import React from "react";

interface BoxComponentProps {
  title: string;
  description: string;
}

const BoxComponent: React.FC<BoxComponentProps> = ({ title, description }) => {
  return (
    <div className="bg-gray-200 p-4 w-full rounded-lg box">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default BoxComponent;
