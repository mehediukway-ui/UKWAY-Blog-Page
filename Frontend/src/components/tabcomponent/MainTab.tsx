import { useState } from "react";
import { Tab } from "@headlessui/react";
import IELTS from "./ielts";
import PTE from "./pte";
import English from "./english";

import {
  MinusSmallIcon,
  PlusSmallIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

// Mock data for demonstration
const categories = [
  {
    id: 1,
    title: "IELTS",
    component: IELTS,
  },
  {
    id: 2,
    title: "PTE",
    component: PTE,
  },
  {
    id: 3,
    title: "Spoken English with phonetics and phonology",
    component: English, // Assuming PTE component will be used for this category as well
  },
];

export default function Example() {
  const themeColor = "#001580";

  // State to keep track of the active tab
  const [activeTab, setActiveTab] = useState(categories[0].id);

  return (
    <div className="w-full flec px-2 pt-16 sm:px-0">
      <Tab.Group>
        <Tab.List className="flex py-5 space-x-1 rounded-xl p-1">
          {categories.map((category) => (
            <Tab
              key={category.id}
              className={({ selected }) =>
                classNames(
                  "flex items-center justify-between flex-shrink-0 px-6 py-2 rounded-md shadow-sm text-sm font-medium leading-5",
                  selected
                    ? "bg-[#5046E5] font-bold text-white shadow"
                    : "text-black font-semibold bg-gray-100"
                )
              }
              onClick={() => setActiveTab(category.id)}
            >
              <div className="flex items-center justify-between">
                <span className="mr-2">{category.title}</span>
                <div className="opacity-100">
                  {activeTab === category.id ? (
                    <MinusSmallIcon className="h-6 w-6 text-white" />
                  ) : (
                    <PlusSmallIcon className="h-6 w-6 text-gray-400" />
                  )}
                </div>
              </div>
            </Tab>
          ))}
        </Tab.List>

        <Tab.Panels className="flex-grow transition-opacity duration-500">
          {categories.map((category) => (
            <Tab.Panel
              key={category.id}
              className={classNames(
                "rounded-xl bg-white p-3 transition-opacity transform-pin duration-1000",
                `ring-offset-2 ring-offset-${themeColor.substring(
                  1
                )} focus:outline-none `,
                activeTab === category.id ? "opacity-100" : "opacity-0"
              )}
            >
              {/* Render the component based on active tab */}
              {activeTab === category.id && <category.component />}
            </Tab.Panel>
          ))}
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}
