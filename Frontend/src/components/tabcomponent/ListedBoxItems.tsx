import React, { useState } from "react";
import { Modal } from "antd";
import BoxComponent from "./box";

interface ListedBoxItemsProps {
  data: { title: string; description: string }[];
}

const ListedBoxItems: React.FC<ListedBoxItemsProps> = ({ data }) => {
  const [selectedBox, setSelectedBox] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(true);

  const handleClick = (index: number) => {
    setSelectedBox(selectedBox === index ? null : index);
    setModalVisible(true);
  };

  const handleCancel = () => {
    setModalVisible(false);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap">
        {data.map((group, index) => (
          <div key={index} className="w-full lg:w-1/2 mb-6 lg:mb-0">
            <div
              onClick={() => handleClick(index)}
              className={`cursor-pointer whitespace-nowrap flex justify-between items-center m-2 gap-3 rounded-md px-5 py-2 ${
                selectedBox === index
                  ? "bg-[#5046E5] font-bold text-white shadow"
                  : "text-black font-semibold bg-[#F1F5F9] "
              }`}
            >
              {group.title}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-3 w-3 transition-transform transform ${
                  selectedBox === index ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
            <Modal
              visible={modalVisible && selectedBox === index}
              onCancel={handleCancel}
              footer={null}
              centered
            >
              <div className=" py-6 grid grid-cols-1 gap-4">
                <BoxComponent
                  title={group.title}
                  description={group.description}
                />
              </div>
            </Modal>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListedBoxItems;
