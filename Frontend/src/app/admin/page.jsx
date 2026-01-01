"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowLeftOnRectangleIcon,
  PlusIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import AllBlog from "../admin/blog/page";
import AddUniversity from "../admin/university/page";
import AddBlog from "../admin/blog/form/page";

const components = {
  "All Blogs": AllBlog,
  "Add University": AddUniversity,
  "Add blog": AddBlog,
};

export default function Sidebar() {
  const [selectedItem, setSelectedItem] = useState("All Blogs");

  const router = useRouter();

  const handleMenuItemClick = (itemName) => {
    setSelectedItem(itemName);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setSelectedItem(null);
    router.push("/login");
  };
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!localStorage.getItem("token")) {
        router.push("/login");
      }
    }
  });
  useEffect(() => {
    // Save the selected item to local storage whenever it changes
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedItem", selectedItem);
    }
  }, [selectedItem]);
  const menuItems = [
    { name: "All Blogs", icon: <UserIcon className="w-4 h-4" /> },
    { name: "Add University", icon: <PlusIcon className="w-4 h-4" /> },
    { name: "Add blog", icon: <PlusIcon className="w-4 h-4" /> },
    { name: "Log out", icon: <ArrowLeftOnRectangleIcon className="w-5 h-5" /> },
  ];

  const SelectedComponent = components[selectedItem] || (() => null);

  return (
    <>
      <div className="flex min-h-screen overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-600 my-16">
        <div className="hidden sm:flex-1 lg:flex grow flex-col gap-y-5 overflow-y-auto  px-6 min-h-[100vh] w-1/5 min-w-[150px] ">
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {menuItems.map((item) => (
                    <li
                      key={item.name}
                      onClick={() =>
                        item.name === "Log out"
                          ? logout()
                          : handleMenuItemClick(item.name)
                      }
                      className={
                        (item.name === selectedItem
                          ? "bg-[#001480]  text-white   "
                          : " ") +
                        " group flex items-center gap-x-3 cursor-pointer rounded-md text-black p-2 text-sm leading-6 font-semibold"
                      }
                    >
                      {item.icon}
                      {item.name}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>
        <div className="w-full border-2 m-2 sm:w-4/5 min-h-screen  overflow-y-hidden scrollbar-thin scrollbar-thumb-gray-600">
          <SelectedComponent />
        </div>
      </div>
    </>
  );
}
