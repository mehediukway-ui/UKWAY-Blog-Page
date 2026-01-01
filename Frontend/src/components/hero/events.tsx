"use client";
import { useInView } from "react-intersection-observer";
import {
  AcademicCapIcon,
  BanknotesIcon,
  CheckBadgeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  ReceiptRefundIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { SetStateAction, useState } from "react";
import Slider from "react-slick";

const actions = [
  {
    date: "1 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "2 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "3 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "4 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "5 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "6 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "7 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "8 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "9 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
  {
    date: "10 NOV",
    href: "event-details",
    icon: ClockIcon,
    place: "Bangladesh",
    time: "2:30-4:00 PM",
    description: `Interview of the aplicants will be conducted`,
  },
];

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Events() {
  const [activeSlide, setActiveSlide] = useState(1);
  const [slider, setSlider] = useState<Slider | null>(null);

  const settings = {
    className: "slider variable-width",

    dots: false,
    infinite: true,
    // speed: 2000,
    // centerMode: true,
    // slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    prevArrow: <></>,
    nextArrow: <></>,
    variableWidth: true,
    afterChange: (currentSlide: any) => {
      setActiveSlide((currentSlide + 1) % actions.length);
      // console.log(activeSlide);
    },
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
          variablewidth: false,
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
      className={`pt-6 sm:pt-16 flex flex-col m-auto transform transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      ref={ref}
    >
      <div className="sm:mx-auto max-w-7xl sm:mb-10 text-left w-full">
        <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl text-left">
          Upcoming Events
        </p>
        {/* <p className="mt-6 text-md leading-8 tracking-tight text-gray-600">
          At UKWAY Limited, our services are designed to be your compass on the
          journey to higher education. With a focus on personalized guidance and
          unwavering support, we offer a comprehensive range of services that
          cater to every aspect of your study abroad aspirations.
        </p> */}
      </div>
      <div className="sm:max-w-7xl sm:mt-0 mt-6 m-auto w-full overflow-hidden">
        <Slider {...settings} ref={(slider) => setSlider(slider)}>
          {actions.map((action, actionIdx) => {
            return actionIdx === activeSlide ? (
              <div
                key={actionIdx}
                className={classNames(
                  "border rounded-2xl overflow-hidden m-2 shadow-xl hover:shadow-gray-800 hover:shadow-md hover:scale-105 ease-in-out duration-300 cursor-help"
                )}
                style={{
                  width: "2%",
                  height: "300px",
                }}
              >
                <div className="flex justify-center h-[300px]">
                  <div className="flex flex-col justify-between rounded-lg bg-gradient-to-br to-primaryColor from-tertiaryColor p-4 text-white pr-6">
                    <div className="text-xl">{action.date}</div>
                    <div className="sm:flex justify-between">
                      <div>{action.place}</div>
                      <div>{action.time}</div>
                    </div>
                    <div> {action.description}</div>
                    <a href={action.href}>
                      <button
                        data-te-ripple-init
                        type="button"
                        className="inline-block rounded-md border-2 border-primary-100 mt-2 px-6 pb-[6px] pt-2 text-xs font-medium uppercase leading-normal text-primary-700 transition duration-150 ease-in-out hover:border-primary-accent-100 hover:bg-neutral-500 hover:bg-opacity-10 focus:border-primary-accent-100 focus:outline-none focus:ring-0 active:border-primary-accent-200 dark:text-primary-100 dark:hover:bg-neutral-100 dark:hover:bg-opacity-10"
                      >
                        View details
                      </button>
                    </a>
                  </div>
                  <div className="rounded-md -ml-3 border-r-2 border-gray-300 overflow-hidden sm:inline-block hidden">
                    <img
                      src="https://picsum.photos/300/200"
                      className="h-full rounded-md border-r-2 border-gray-300"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={actionIdx}
                className={classNames(
                  "rounded-lg bg-[#e5e7eb] overflow-hidden m-2 border-r-2 border-gray-300"
                )}
                style={{
                  width: "80px",
                  height: "300px",
                }}
              >
                <div className="h-[300px] text-xl text-gray-500 text-left p-4">
                  {action.date}
                </div>
              </div>
            );
          })}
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
