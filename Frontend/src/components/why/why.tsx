import React from "react";
import { CheckIcon } from "@heroicons/react/20/solid";

interface TimelineEvent {
  id: number;
  content: string;
  target: string;
  href: string;
  icon: React.ElementType;
  iconBackground: string;
}

interface WhyChooseUsProps {
  title: string;
  timeline: TimelineEvent[];
  imageSrc: string;
  alt:string;
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  title,
  timeline,
  imageSrc,
  alt
}) => {
  return (
    <div className="md:flex items-center py-12">
      <div className="sm:mb-10 w-full sm:w-1/2 text-left">
        <p className="text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl">
          {title}
        </p>
        <ul role="list" className="mt-4">
          {timeline.map((event) => (
            <li key={event.id} className="flex items-center py-2">
              <span
                className={classNames(
                  event.iconBackground,
                  "h-6 w-6 rounded-full flex items-center justify-center ring-4 ring-white"
                )}
              >
                <event.icon className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
              <p className="ml-2 text-md md:text-lg text-gray-500">
                {event.content}{" "}
                <span className="font-medium text-gray-900">
                  {event.target}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="w-full sm:w-1/2 sm:px-8 py-8 sm:py-10">
        <img
          src={imageSrc}
          className="w-full h-auto rounded-2xl"
          alt={alt}
        />
      </div>
    </div>
  );
};

export default WhyChooseUs;
