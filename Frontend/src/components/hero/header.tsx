"use client";
import { PhoneFilled } from "@ant-design/icons";
import { Dialog, Disclosure, Popover, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  BriefcaseIcon,
  InformationCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Fragment, useState } from "react";

import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Image from "next/image";

const countries = [
  {
    name: "United Kingdom",
    href: "/study-in-uk-from-bangladesh",
    icon: "/images/united-kingdom.png",
  },
  {
    name: "United States",
    href: "/study-in-usa-from-bangladesh",
    icon: "/images/united-states.png",
  },
  {
    name: "Australia",
    href: "/study-in-australia-from-bangladesh",
    icon: "/images/australia.png",
  },
  {
    name: "Canada",
    href: "/study-in-canada-from-bangladesh",
    icon: "/images/canada.png",
  },
];

const locations = [
  {
    name: "BD Office",
    address:
      "Level - 4, Keari Plaza, Sat Masjid Road, Dhanmondi - 15, Dhaka 1209",
  },
  {
    name: "UK Office (Head)",
    address: "154 Northbrook’s, Harlow, Essex CM19 4DQ, UK",
  },
  {
    name: "UK Office (Cardiff)",
    address: "1st Floor, Unit 1-3, Dumballs Road, CF10 5FG, Cardiff, UK",
  },
];

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default function CustomHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isModalHovered, setIsModalHovered] = useState(false);

  const openLocationInMap = (location: string | number | boolean) => {
    const address = encodeURIComponent(location);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${address}`,
      "_blank"
    );
  };
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <>
      <header className="bg-white max-w-[1500px] z-10 w-screen top-0 left-0 border border-b-gray-300  ">
        <div className="flex justify-between items-center py-4 px-2 md:px-6">
          <div className="flex max-w-7xl lg:flex-1">
            <a href="/" className="-m-1 p-1">
              <span className="sr-only">UKWAY</span>
              {/* <Image
                className="w-auto h-12"
                 src="/images/ukwaylogo.webp"
                alt="UKWAY"
                width={100}
                height={100}
              /> */}
              <img
                className="w-auto h-12"
                src="/images/ukwaylogo.webp"
                alt="UKWAY"
                // width={100}
                // height={100}
              />
            </a>
          </div>
          <div className="relative">
            <div className="flex items-center space-x-4 text-[12px] md:text-[16px]">
              {/* phone number */}
              <div className="rounded-[50%] flex items-center justify-center h-[30px] w-[30px] bg-[#0F1A81] p-1">
                <PhoneFilled className="text-white" />
              </div>
              <div className="flex flex-col">
                <a className="font-semibold" href="tel:+447740599577">
                  +447740599577
                </a>
                <a className="font-semibold" href="tel:+880 1620 353926">
                  +880 1620 353926
                </a>
              </div>
            </div>
            {/* Modal */}
          </div>
        </div>

        <div className="flex relative bg-[#001480]  py-4 lg:mx-auto">
          <nav
            className="mx-auto flex max-w-7xl  items-center justify-between p-2 lg:px-12"
            aria-label="Global"
          >
            <div className="flex pb-2  absolute right-10 lg:hidden">
              <button
                type="button"
                className="-m-2.5 flex justify-end items-center rounded-md p-2.5 text-white"
                onClick={() => setMobileMenuOpen(true)}
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon className="h-6 w-6 " aria-hidden="true" />
              </button>
            </div>
            <Popover.Group className="hidden lg:flex lg:gap-x-12">
              <a
                href="/"
                className="text-lg font-semibold leading-6 text-white "
              >
                Home
              </a>
              <a
                href="/whyStudyAbroad"
                className="text-lg font-semibold leading-6 text-white "
              >
                Why Study Abroad?
              </a>

              <Popover className="relative">
                {({ open }) => (
                  <>
                    <Popover.Button className="flex items-center gap-x-1 text-lg font-semibold leading-6 text-white  focus:outline-none">
                      Explore Countries
                      <ChevronDownIcon
                        className={
                          open
                            ? "transform rotate-180 ease-in-out duration-300 h-5 w-5 flex-none text-gray-400"
                            : "ease-in-out duration-300 h-5 w-5 flex-none text-gray-400"
                        }
                        aria-hidden="true"
                      />
                    </Popover.Button>

                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-200"
                      enterFrom="opacity-0 translate-y-1"
                      enterTo="opacity-100 translate-y-0"
                      leave="transition ease-in duration-150"
                      leaveFrom="opacity-100 translate-y-0"
                      leaveTo="opacity-0 translate-y-1"
                    >
                      <Popover.Panel className="absolute left-16 top-full z-10 mt-3 w-screen max-w-[20rem] overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-gray-300">
                        <div className="p-2">
                          {countries.map((item) => (
                            <div
                              key={item.name}
                              className="group relative flex items-center gap-x-2 rounded-lg px-2 py-2 text-lg leading-6 hover:bg-gray-50"
                            >
                              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                                <img
                                  src={item.icon}
                                  className="h-8 w-8 text-white group-hover:text-indigo-600"
                                  aria-hidden="true"
                                />
                              </div>
                              <div className="flex-auto pl-3">
                                <a
                                  href={item.href}
                                  className="block font-semibold text-gray-700"
                                >
                                  {item.name}
                                  <span className="absolute inset-0" />
                                </a>
                                <span
                                  className="pointer-events-none absolute right-6 top-6 text-gray-300 hover:text-gray-600"
                                  aria-hidden="true"
                                >
                                  <svg
                                    className="h-6 w-6"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M20 4h1a1 1 0 00-1-1v1zm-1 12a1 1 0 102 0h-2zM8 3a1 1 0 000 2V3zM3.293 19.293a1 1 0 101.414 1.414l-1.414-1.414zM19 4v12h2V4h-2zm1-1H8v2h12V3zm-.707.293l-16 16 1.414 1.414 16-16-1.414-1.414z" />
                                  </svg>
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Popover.Panel>
                    </Transition>
                  </>
                )}
              </Popover>
              <a
                href="/ielts-pte"
                className="text-lg font-semibold leading-6 text-white "
              >
                Language Preparation
              </a>

              <a
                href="/services"
                className="text-lg font-semibold leading-6 text-white "
              >
                Services
              </a>
              <a
                href="/contact"
                className="text-lg font-semibold leading-6 text-white "
              >
                Contact Us
              </a>
            </Popover.Group>
          </nav>
        </div>
        <Dialog
          as="div"
          className="lg:hidden "
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
        >
          <div className="fixed inset-0 z-10 " />
          <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <a href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">UKWAY</span>
                <img
                  className="h-8 w-auto"
                  src="/images/ukwaylogo.webp"
                  alt="UKWAY"
                />
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  <a
                    href="whyStudyAbroad"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 "
                  >
                    Why Study Abroad?
                  </a>

                  <Disclosure as="div" className="-mx-3">
                    {({ open }) => (
                      <>
                        <Disclosure.Button className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 ">
                          Explore Countries
                          <ChevronDownIcon
                            className={classNames(
                              open ? "rotate-180" : "",
                              "h-5 w-5 flex-none"
                            )}
                            aria-hidden="true"
                          />
                        </Disclosure.Button>
                        <Disclosure.Panel className="mt-2 space-y-2">
                          {[...countries].map((item) => (
                            <Disclosure.Button
                              key={item.name}
                              as="a"
                              href={item.href}
                              className="block rounded-lg py-2 pl-6 pr-3 text-lg font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                            >
                              {item.name}
                            </Disclosure.Button>
                          ))}
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>

                  <a
                    href="ielts-pte"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 "
                  >
                    Language Preparation
                  </a>

                  <a
                    href="services"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 "
                  >
                    Services
                  </a>
                  <a
                    href="contact"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 "
                  >
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </Dialog.Panel>
        </Dialog>
      </header>
    </>
  );
}
