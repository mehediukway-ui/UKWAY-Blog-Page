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
import { useState } from "react";
import Slider from "react-slick";
import dynamic from "next/dynamic";
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const quotes = [
  {
    name: "Rafusn Lanin",
    image: "images/testimonial/author-4.png",
    content: `I am very much pleased with this consultancy. In my opinion this actually the best consultancy a student can get for studying abroad. I got my visa within a week. I recommend to everyone who are thinking to complete your further study in abroad please visit their office I am sure every person will be satisfied like me.`,
  },
  {
    name: "Akib Saadat",
    image: "images/testimonial/author-2.png",
    content: `I am very happy with this consultancy. In my opinion this actually the best consultancy a student can get for studying abroad. I got my visa within 4 days. They're very helpful and friendly. I recommend to everyone who are thinking to complete your further study in abroad please visit their office.`,
  },
  {
    name: "Jarin Shaima",
    image: "images/testimonial/author-1.png",
    content: `UKWAY Education Consultants is, in one word, a dreamcatcher and making it happen. After the Almighty and my parents, it was them who made it their mission to help me enter the university and country of my dreams. You only need to take one step forward. I pray the best for their success. ❤️`,
  },
  {
    name: "Abid Ahmed",
    image: "images/testimonial/author-3.png",
    content: `UKWAY Education Consultants played an important role in my Student Visa Application of UK. They helped me get through every hurdle throughout my process. I was guided very well for each of my Query. I am happy with UKWAY and their services. I am thankful to UKWAY to guide me to make my dream come true.`,
  },
];
const actions = [
  {
    video: "https://www.youtube.com/embed/wG4U_9sO_PE?si=ftueR9INrxzSW6UF",
    name: `MD RAFSUN ZANI SARKAR`,
    university: `Ulster University, UK`,
    image: "images/testimonial/author-4.png",
    // caption:`MD RAFSUN ZANI SARKAR, Ulster University`
  },
  {
    video: "https://www.youtube.com/embed/GHvVEu2LcT8?si=pqURLgmVIm8xecj-",
    name: `Akib Saadat`,
    university: `University of South Wales, UK`,
    image: "images/testimonial/author-2.png",
    // caption:`Akib Saadat, University of South Wales, UK`
  },
  {
    video: "https://www.youtube.com/embed/GFgxMlUzKhA?si=sXSmFmeP89E_gweo",
    name: `Jarin Shaima`,
    university: `University of Chestar, UK`,
    image: "images/testimonial/author-1.png",
    // caption:`Jarin Shaima, University of Chestar, UK`
  },
  // {
  //   video: "https://www.youtube.com/embed/GHvVEu2LcT8?si=V8KfRyq2_cSwBeJI",
  //   caption:`Akib Saadat, a successful applicant to the USW | Study Abroad | Education Consultant`
  // },
  {
    video: "https://www.youtube.com/embed/itVS38IAcmA?si=67npyMz7fRnoBLc9",
    name: `Abid Ahmed`,
    university: `University of South Wales, UK`,
    image: "images/testimonial/author-3.png",
    // caption:`Abid Ahmed, University of South Wales, UK`
  },
];

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default function StudentStories() {
  const [slider, setSlider] = useState<Slider | null>(null);
  const [quote, setQuote] = useState(quotes[0]);
  const [currSlide, setCurrSlide] = useState(0);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    variableWidth: true,
    autoplaySpeed: 5000,
    centerMode: true,
    prevArrow: <></>,
    nextArrow: <></>,
    afterChange: (currentSlide: any) => {
      setQuote(quotes[currentSlide % quotes.length]);
      setCurrSlide(currentSlide);
    },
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
      className={`pt-6 sm:pt-16 sm:flex gap-10 sm:max-w-7xl m-auto transform transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      ref={ref}
    >
      <div className="sm:mx-auto max-w-7xl lg:text-center">
        <p className="text-3xl font-bold text-primaryColor tracking-tight text-left">
          Our students share their stories
        </p>

        <div className="mt-6 text-md leading-8 tracking-tight text-gray-600 text-left">
          {/* At UKWAY Limited, we're dedicated to helping students achieve their
          dreams. Here's what some of our students have to say about their
          experience with us. */}
          <figure className="mt-5 flex flex-auto flex-col justify-around">
            <blockquote className="text-sm leading-8 text-gray-900 sm:h-[30vh] h-[20vh]">
              <p>
                <i>{quote.content}</i>
              </p>
            </blockquote>
            <figcaption className="mt-2 flex items-center gap-x-6">
              <img
                className="h-14 w-14 rounded-full"
                src={quote.image}
                alt=""
              />
              <div className="text-base">
                <div className="font-semibold text-gray-900">{quote.name}</div>
                <div className="mt-1 text-gray-500 text-sm">Student</div>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="relative sm:max-w-[90vw] max-w-[95vws] sm:w-2/3 sm:m-5 sm:mt-2 mx-2 sm:mx-auto sm:float-right">
        <Slider {...settings} ref={(slider) => setSlider(slider)}>
          {actions.map((action, actionIdx) => (
            <div
              key={actionIdx}
              className={classNames(
                actionIdx === 0
                  ? "rounded-tl-lg rounded-tr-lg sm:rounded-tr-none"
                  : "",
                actionIdx === 1 ? "sm:rounded-tr-lg" : "",
                actionIdx === actions.length - 2 ? "sm:rounded-bl-lg" : "",
                actionIdx === actions.length - 1
                  ? "rounded-bl-lg rounded-br-lg sm:rounded-bl-none"
                  : "",
                // actionIdx !== currSlide ? "opacity-50 bg-black" : "",
                "group relative sm:pl-3 sm:pr-3 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500"
              )}
            >
              <div className="bg-gray-500 overflow-hidden rounded-md shadow-2xl h-[40vh] w-[70vh]">
                <div className="relative aspect-w-24 aspect-h-9 h-full">
                  {/* <iframe
                        width="100%"
                        height="100%"
                        src={action.video}
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        loading="lazy"
                        frameBorder="0"
                        allowFullScreen
                        className={classNames(
                          actionIdx !== currSlide ? "opacity-10 bg-black transition duration-150 ease-in-out" : "transition duration-300 ease-in-out"
                        )}
                    >
                    </iframe> */}
                  <div
                    className={classNames(
                      actionIdx !== currSlide
                        ? "opacity-10 bg-black transition duration-150 ease-in-out"
                        : "transition duration-300 ease-in-out",
                      "h-full w-full "
                    )}
                  >
                    <ReactPlayer
                      width="100%"
                      height="100%"
                      url={action.video}
                      light
                      playing
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      loading="lazy"
                      frameBorder="0"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
              {/* <div className="text-gray-900 text-md pt-6 w-[60vh] text-justify italic"></div> */}
              <figcaption className="-mt-1 p-2 rounded-b-lg flex items-center gap-x-6 bg-primaryColor">
                {/* <img
                    className="h-10 w-10 rounded-full"
                    src={action.image}
                    alt=""
                  /> */}
                <div className="text-center w-full">
                  <div className="font-semibold text-tertiaryColor">
                    {action.name.toUpperCase()}
                  </div>
                  <div className="mt text-secondaryColor text-sm">
                    {action.university}
                  </div>
                </div>
              </figcaption>
            </div>
          ))}
        </Slider>
        {
          <div className="absolute max-w-7xl sm:w-full flex justify-center gap-[80vh] -mt-48 -mr-5">
            <div
              onClick={() => prevSlide()}
              className="h-10 w-10 border border-gray-900 rounded-full flex justify-center bg-slate-100 hover:bg-slate-100 hover:cursor-pointer ease-in-out"
              style={{ alignItems: "center" }}
            >
              <ChevronLeftIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div
              onClick={() => nextSlide()}
              className="h-10 w-10 border border-gray-900 rounded-full flex justify-center bg-slate-100 hover:bg-slate-100 hover:cursor-pointer ease-in-out"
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
