"use client";
import { useInView } from "react-intersection-observer";
import {
  CheckIcon,
  HandThumbUpIcon,
  UserIcon,
} from "@heroicons/react/20/solid";

const timeline = [
  {
    id: 1,
    content: "We provide",
    target: "Free Consultation",
    href: "contact",
    icon: CheckIcon,
    iconBackground: "bg-primaryColor",
  },
  {
    id: 2,
    content: "We offer",
    target: "Personal Guidance",
    href: "contact",
    // date: 'Sep 22',
    // datetime: '2020-09-22',
    icon: CheckIcon,
    iconBackground: "bg-tertiaryColor",
  },
  {
    id: 3,
    content: "We provide",
    target: "Post-landing Services",
    href: "contact",
    // date: 'Sep 28',
    // datetime: '2020-09-28',
    icon: CheckIcon,
    iconBackground: "bg-primaryColor",
  },
  {
    id: 4,
    content: "We have",
    target: "No File Opening Charge",
    href: "contact",
    // date: 'Sep 30',
    // datetime: '2020-09-30',
    icon: CheckIcon,
    iconBackground: "bg-blue-500",
  },
  {
    id: 5,
    content: "For all of these,",
    target: "No Service Charge",
    href: "contact",
    // date: 'Oct 4',
    // datetime: '2020-10-04',
    icon: CheckIcon,
    iconBackground: "bg-green-500",
  },
];

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default function WhyChooseUs() {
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
      <div className="sm:mx-auto max-w-5xl lg:text-center sm:mb-10">
        <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl text-left">
          Why Choose Us?
        </p>
      </div>
      <div className="flow-root sm:pt-0 pt-8 sm:flex justify-between sm:max-w-5xl m-auto">
        <ul role="list" className="sm:-mb-8">
          {timeline.map((event, eventIdx) => (
            <li key={event.id}>
              <div className="relative pb-8">
                {eventIdx !== timeline.length - 1 ? (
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
        <div className="w-1/4 sm:mt-6 hidden sm:inline-block">
          <img src="whychooseus.png" className="w-full"></img>
        </div>
      </div>
    </div>
  );
}
