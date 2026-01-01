import { useEffect, useRef, useState } from "react";
import useIsInMiddle from "../utils/IsInMiddle";
import { CaretDownOutlined } from "@ant-design/icons";

export default function Offerings() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const targetRef = useRef<any>(null);

  const isVisible = useIsInMiddle(targetRef);

  useEffect(() => {
    const handleScroll = () => {
      const divElement = document.getElementById("scrollableDiv");
      if (divElement) {
        const { top } = divElement.getBoundingClientRect();
        setScrollPosition(-top);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const data = [
    {
      src: "/howtostart/Step 1_ Research and Reflect.png",
      alt: "Research",
      stepTitle: "Step 1: Research and Reflect",
      comment:
        "Begin by reflecting on your academic interests, career goals, and the kind of cultural experiences you wish to gain. Use these insights to research potential destinations, universities, and courses. Consider factors like the quality of education, language of instruction, cost of living, and the availability of scholarships or financial aid. Resources such as university websites, educational forums, and country-specific study guides can be invaluable in this phase.",
    },
    {
      src: "/howtostart/Step 2_ Prepare Your Applications.png",
      alt: "Prepare Your Application",
      stepTitle: "Step 2: Prepare Your Applications",
      comment:
        "Once you've shortlisted your preferred institutions, start preparing your applications. This involves gathering necessary documents such as transcripts, letters of recommendation, and proof of language proficiency (e.g., IELTS, TOEFL scores). Crafting a compelling personal statement that highlights your achievements, motivations, and how you plan to contribute to the university community is crucial. Pay attention to each university's application deadlines and requirements to ensure a smooth process.",
    },
    {
      src: "/howtostart/Step 3_ Secure Financing and Scholarships.png",
      alt: "Scholarships",
      stepTitle: "Step 3: Secure Financing and Scholarships",
      comment:
        "Exploring and securing financing options is vital. Investigate scholarships, grants, and bursaries offered by your chosen universities, private organisations, and government bodies. Consider applying for educational loans if necessary. It's important to start this process early, as securing funding can be competitive and time-consuming. Planning your budget for tuition, accommodation, living expenses, and insurance will help manage your finances abroad effectively.",
    },
    {
      src: "/howtostart/Visa Application and Pre-departure Preparations.png",
      alt: "Visa Apllication",
      stepTitle: "Step 4: Visa Application and Pre-departure Preparations",
      comment:
        "After receiving your acceptance letter, the next step is applying for a student visa. Research the visa requirements for your study destination and gather the necessary documentation, which typically includes proof of acceptance, financial means, and health insurance. After securing your visa, focus on pre-departure preparations such as booking flights, arranging accommodation, and attending pre-departure briefings offered by your university or local education councils. Familiarising yourself with the culture, legal system, and student support services of your destination country can ease the transition.",
    },
  ];
  return (
    <div className="container lg:mb-[150px] relative pt-[60px] max-w-7xl  mx-auto">
      <p className="my-6  text-3xl font-bold tracking-tight text-primaryColor text-left">
        How to Start
      </p>
      <div
        ref={targetRef}
        id="scrollableDiv"
        className="hidden lg:block w-1  bg-center  absolute h-full left-1/2 transform -translate-x-1/2"
        style={{ backgroundImage: "url('/dot.png')" }}
      >
        <div className="shimmer-animation"></div>

        {isVisible && (
          <div
            className="w-1 bg-[#001580] relative glow-animation"
            style={{
              height: `calc(25% + ${scrollPosition}px)`,
              borderRadius: "10px", // Adjust the radius as needed
            }}
          >
            <div className="absolute bottom-[-9px] left-1/2 transform -translate-x-1/2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#001580"
                viewBox="0 0 24 24"
                strokeWidth="3.5"
                stroke="#001580"
                className="w-6 h-6 "
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
                />
              </svg>
            </div>
          </div>
        )}
      </div>
      <div className="">
        {data.map((item, index) => (
          <div
            key={index}
            className={`flex items-center my-12
             ${
               index % 2 === 0
                 ? "lg:flex-row flex-col"
                 : "lg:flex-row-reverse flex-col"
             }`}
            // style={{ flexDirection: index % 2 === 0 ? "row" : "row-reverse" }}
          >
            <img
              src={item.src}
              alt={item.alt}
              className={`w-[98vw] rounded-3xl  lg:w-[50%] 
              ${index % 2 === 0 ? "lg:mr-8" : "lg:ml-8"}`}
            />
            <div
              className={`flex flex-col mt-4 lg:w-[50%]  ${
                index % 2 === 0 ? "  lg:ml-8" : " lg:mr-8"
              }`}
            >
              <div className=" text-[24px] font-semibold">{item.stepTitle}</div>
              <p className="  py-4   ">{item.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
