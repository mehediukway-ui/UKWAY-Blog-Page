"use client";
import { useInView } from "react-intersection-observer";
import { TicketIcon } from "@heroicons/react/20/solid";
import {
  AcademicCapIcon,
  BanknotesIcon,
  ChatBubbleBottomCenterIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  CheckBadgeIcon,
  ChevronDoubleDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CurrencyBangladeshiIcon,
  CursorArrowRippleIcon,
  DocumentTextIcon,
  HandRaisedIcon,
  HomeIcon,
  PuzzlePieceIcon,
  ReceiptRefundIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import Slider from "react-slick";

const actions = [
  {
    title: "Recent news for international students",
    subtitle: "A comprehensive guide about Study Abroad",
    photo: "blog1.jpeg",
    writerphoto: "images/logo-white.png",
    tag1: "UKWAY",
    tag2: "StudyAbroad ",
    tag3: "HigherEducation",
    name: "UKWAY",
    designation: "Educational Consultant",
  },
  {
    title: "Careers for international students",
    subtitle: "A comprehensive guide about Study Abroad",
    photo: "blog2.jpeg",
    writerphoto: "images/logo-white.png",
    tag1: "UKWAY",
    tag2: "StudyAbroad ",
    tag3: "HigherEducation",
    name: "UKWAY",
    designation: "Educational Consultant",
  },
  {
    title: "Motivational Writings for exploring the world",
    subtitle: "A comprehensive guide about Study Abroad",
    photo: "blog3.jpg",
    writerphoto: "images/logo-white.png",
    tag1: "UKWAY",
    tag2: "StudyAbroad ",
    tag3: "HigherEducation",
    name: "UKWAY",
    designation: "Educational Consultant",
  },
  {
    title: "Top universities' Scholarship News",
    subtitle: "A comprehensive guide about Study Abroad",
    photo: "blog4.jpg",
    writerphoto: "images/logo-white.png",
    tag1: "UKWAY",
    tag2: "StudyAbroad ",
    tag3: "HigherEducation",
    name: "UKWAY",
    designation: "Educational Consultant",
  },
];

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Blogs() {
  const [slider, setSlider] = useState<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    variableWidth: true,
    autoplaySpeed: 5000,
    prevArrow: <></>,
    nextArrow: <></>,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
    ],
  };

  const prevSlide = () => {
    slider?.slickPrev();
  };

  const nextSlide = () => {
    slider?.slickNext();
  };
  const [ref, inView] = useInView({
    triggerOnce: true,
  });
  return (
    <div
      className={`pt-6 sm:pt-16 transform transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      ref={ref}
    >
      <div className="sm:mx-auto max-w-7xl lg:text-center sm:mb-10">
        <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl text-left">
          Blogs
        </p>
        {/* <p className="mt-6 text-md leading-8 tracking-tight text-gray-600 text-left">
          At UKWAY Limited, our services are designed to be your compass on the
          journey to higher education. With a focus on personalized guidance and
          unwavering support, we offer a comprehensive range of services that
          cater to every aspect of your study abroad aspirations.
        </p> */}
      </div>
      <div className="sm:max-w-7xl sm:mt-0 mt-6 m-auto overflow-hidden rounded-2xl">
        <Slider {...settings} ref={(slider) => setSlider(slider)}>
          {actions.map((action, actionIdx) => (
            <div
              key={actionIdx}
              className="flex flex-wrap place-items-center pr-6"
            >
              <div className="overflow-hidden shadow-lg transition duration-500 ease-in-out transform hover:-translate-y-5 hover:shadow-2xl rounded-lg h-90 w-90 sm:w-80 cursor-pointer m-auto">
                <a href="blog-details" className="w-full block h-full">
                  <img
                    alt="blog photo"
                    src={action.photo}
                    className="max-h-40 w-full object-cover"
                  />
                  <div className="bg-white w-full p-4">
                    <p className="text-primaryColor text-2xl font-medium">
                      {action.title}
                    </p>
                    <p className="text-gray-800 text-sm font-medium mb-2">
                      {action.subtitle}
                    </p>
                    {/* <p className="text-gray-600 font-light text-md">
                      It is difficult to believe that we have become so used to
                      having instant access to information at...
                      <span className="inline-flex text-indigo-500">
                        Read More
                      </span>
                    </p> */}
                    <div className="flex flex-wrap justify-starts items-center py-3 border-b-2 text-xs text-white font-medium">
                      <span className="m-1 px-2 py-1 rounded bg-primaryColor">
                        #{action.tag1}
                      </span>
                      <span className="m-1 px-2 py-1 rounded bg-primaryColor">
                        #{action.tag2}
                      </span>
                      <span className="m-1 px-2 py-1 rounded bg-primaryColor">
                        #{action.tag3}
                      </span>
                    </div>
                    <div className="flex items-center mt-2 justify-center">
                      <img className="" width={80} src="images/logo-1.png" />
                      {/* <img
                        className="w-10 h-10 object-cover rounded-full"
                        alt="User avatar"
                        src={action.writerphoto}
                      />

                      <div className="pl-3">
                        <div className="font-medium">{action.name}</div>
                        <div className="text-gray-600 text-sm">
                          {action.designation}
                        </div>
                      </div> */}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </Slider>
        {
          <div className="max-w-7xl text-center flex justify-center gap-4 mt-10">
            <div
              onClick={() => prevSlide()}
              className="h-10 w-10 border border-gray-300 rounded-full flex justify-center hover:bg-slate-100 hover:cursor-pointer ease-in-out"
              style={{ alignItems: "center" }}
            >
              <ChevronLeftIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div
              onClick={() => nextSlide()}
              className="h-10 w-10 border border-gray-300 rounded-full flex justify-center hover:bg-slate-100 hover:cursor-pointer ease-in-out"
              style={{ alignItems: "center" }}
            >
              <ChevronRightIcon className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>
        }
      </div>
    </div>
  );
}
