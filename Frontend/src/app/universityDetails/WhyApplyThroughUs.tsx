"use client";
import { useInView } from "react-intersection-observer";
import {
  CheckIcon,
  HandThumbUpIcon,
  UserIcon,
} from "@heroicons/react/20/solid";

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default function WhyApplyThroughUs({ universityName }: any) {
  const [ref, inView] = useInView({
    triggerOnce: true,
  });
  const timeline = [
    {
      id: 1,
      content: "We are",
      target: "British Council Certified Agents",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 2,
      content: "We are a premium agent of",
      target: universityName,
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-tertiaryColor",
    },
    {
      id: 3,
      content: "We can help you to get an",
      target: "offer letter sooner",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 4,
      content: "We can help you to secure",
      target: "your seat with the guaranteed scholarship",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 5,
      content: "We can help you in the",
      target: "documentation process",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-green-500",
    },
    {
      id: 6,
      content: "We can help you in",
      target: "Interview preparation",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 7,
      content: "We can help you with",
      target: "visa assistance",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-tertiaryColor",
    },
    {
      id: 8,
      content: "We can",
      target: "Pick Up you from Airport",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 9,
      content: "We can help you to",
      target: "purchase your Air Ticket",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 10,
      content: "We can help you to",
      target: "book your accommodation if needed",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-green-500",
    },
  ];
  return (
    <div
      className={`pt-6 sm:py-16 transform transition-all duration-1000 mx-5 sm:mx-0 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      ref={ref}
    >
      <div className="sm:mx-auto max-w-5xl lg:text-center sm:mb-10">
        <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl  text-center">
          Why Apply Through UKWay?
        </p>
      </div>
      <div className=" sm:pt-0 pt-8 sm:flex justify-between sm:max-w-5xl m-auto">
        <ul
          role="list"
          className="sm:-mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4"
        >
          {timeline.map((event, eventIdx) => (
            <li key={event.id}>
              <div className="relative pb-8">
                {eventIdx !== timeline.length - 1 &&
                eventIdx !== timeline.length - 2 ? (
                  <span
                    className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="relative flex space-x-3">
                  <div>
                    <span
                      className={classNames(
                        event.iconBackground,
                        "h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white"
                      )}
                    >
                      <event.icon
                        className="h-5 w-5 text-white"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 m-auto space-x-4">
                    <div>
                      <p className="text-sm text-gray-500">
                        {event.content}{" "}
                        <a
                          href={event.href}
                          className="font-medium text-gray-900"
                        >
                          {event.target}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
