import React, { useState } from "react";
import { Modal } from "antd";
import BoxComponent from "./box";

interface ListedBoxItemsProps {
  data: { title: string; items: { title: string; description: string }[] }[];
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
    <div className="space-y-6">
      <div className="flex flex-wrap">
        {data.map((group, index) => (
          <div key={index} className="w-full lg:w-1/3 mb-6 lg:mb-0">
            <div
              onClick={() => handleClick(index)}
              className={`cursor-pointer flex justify-between items-center m-2 gap-3 rounded-md p-2 ${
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
              <div className=" py-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
                {group.items.map((item, i) => (
                  <BoxComponent
                    key={i}
                    title={item.title}
                    description={item.description}
                  />
                ))}
              </div>
            </Modal>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListedBoxItems;
