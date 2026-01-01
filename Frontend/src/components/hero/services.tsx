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
    title: "Interview Preparation",
    href: "contact",
    icon: PuzzlePieceIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "bg-transparent",
    description: `Our comprehensive interview preparation services will help you build confidence and excel in your university admission interviews.`,
  },
  {
    title: "University Admission",
    href: "contact",
    icon: AcademicCapIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "bg-transparent",
    description: `We're dedicated to helping you secure a place at the institution that best fits your aspirations.`,
  },
  {
    title: "Tuition Fees Payment",
    href: "contact",
    icon: CurrencyBangladeshiIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "bg-transparent",
    description: `We offer convenient solutions for tuition fees payment, ensuring you can focus on your studies without financial stress.`,
  },
  {
    title: "Visa Application",
    href: "contact",
    icon: CursorArrowRippleIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "bg-transparent",
    description: `Our dedicated team will assist you in every step, from filling out forms to preparing documents, to increase your chances of visa approval.`,
  },
  {
    title: "Air Ticket",
    href: "contact",
    icon: TicketIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "bg-transparent",
    description: `Our team will help you book affordable and convenient air tickets, ensuring a smooth journey to your chosen destination.`,
  },
  {
    title: "Pre-Departure Session",
    href: "contact",
    icon: ChatBubbleBottomCenterIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "bg-transparent",
    description: `Our pre-departure sessions provide valuable insights and guidance, helping you adjust to your new environment with confidence.`,
  },

  {
    title: "Airport Pickup",
    href: "contact",
    icon: PuzzlePieceIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "text-transparent",
    description: `We offer airport pickup services, ensuring a warm welcome and a smooth transition to your new home away from home.`,
  },

  {
    title: "Accommodation",
    href: "contact",
    icon: HomeIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "text-transparent",
    description: `We offer a range of specialized accommodation options, ensuring you have a secure and enjoyable stay while studying abroad.`,
  },

  {
    title: "Guardianship",
    href: "contact",
    icon: HandRaisedIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "text-transparent",
    description: `Our guardianship services provide peace of mind for both you and your family.`,
  },

  {
    title: "Consultation",
    href: "contact",
    icon: ChatBubbleOvalLeftEllipsisIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "text-transparent",
    description: `Our expert consultants are here to provide personalized guidance and support for your educational journey. `,
  },

  {
    title: "Documentation",
    href: "contact",
    icon: DocumentTextIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "text-transparent",
    description: `Let us take the hassle out of the process by assisting you with all the necessary paperwork, ensuring a smooth and stress-free experience.`,
  },
];

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Services() {
  const [slider, setSlider] = useState<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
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
          Our Services
        </p>
        <p className="mt-6 text-md leading-8 tracking-tight text-gray-600 text-left">
          At UKWAY Limited, our services are designed to be your compass on the
          journey to higher education. With a focus on personalized guidance and
          unwavering support, we offer a comprehensive range of services that
          cater to every aspect of your study abroad aspirations.
        </p>
      </div>
      <div className="sm:max-w-7xl sm:mt-0 mt-6 m-auto overflow-hidden rounded-2xl">
        <Slider {...settings} ref={(slider) => setSlider(slider)}>
          {actions.map((action, actionIdx) => (
            <div
              key={action.title}
              className={classNames(
                actionIdx === 0
                  ? "rounded-tl-lg rounded-tr-lg sm:rounded-tr-none"
                  : "",
                actionIdx === 1 ? "sm:rounded-tr-lg" : "",
                actionIdx === actions.length - 2 ? "sm:rounded-bl-lg" : "",
                actionIdx === actions.length - 1
                  ? "rounded-bl-lg rounded-br-lg sm:rounded-bl-none"
                  : "",
                "group relative p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 bg-primaryColor border-r-2 border-white transition duration-500 ease-in-out transform hover:-translate-y-3 hover:shadow-2xl"
              )}
            >
              <div>
                <span
                  className={classNames(
                    action.iconBackground,
                    action.iconForeground,
                    "inline-flex rounded-lg p-3 ring-2 ring-white"
                  )}
                >
                  <action.icon className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-base font-semibold leading-6 text-tertiaryColor">
                  <a href={action.href} className="focus:outline-none">
                    {/* Extend touch target to entire panel */}
                    <span className="absolute inset-0" aria-hidden="true" />
                    {action.title}
                  </a>
                </h3>
                <p className="mt-2 text-sm text-secondaryColor sm:h-24">
                  {action.description}
                </p>
              </div>
              <span
                className="pointer-events-none absolute right-6 top-6 text-secondaryColor group-hover:text-tertiaryColor"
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
