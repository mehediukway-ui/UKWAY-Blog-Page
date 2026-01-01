"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import ReactModalVideo from "react-modal-video";
import Faq from "../../../components/faq/Faq2";
import Form2 from "@/components/contact/form2";
interface Params {
  id: string;
}

const ActionsComponent: React.FC<{ params: Params }> = ({ params }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedVideo, setSelectedVideo] = useState<string>("");
  const videoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const faqRefs = useRef<(HTMLDivElement | null)[]>([]);
  const actions = useMemo(
    () => [
      {
        id: 1,
        video: "https://www.youtube.com/embed/2kuhXf4PypM?si=9D3MZiaHTusQJEQK",
        thumbnail: "https://img.youtube.com/vi/2kuhXf4PypM/0.jpg",
        faqs: [
          {
            question: "Which country should I select?",
            answer:
              "The choice of country depends on various factors such as your academic goals, preferred lifestyle, budget, and career prospects. Researching and evaluating different countries based on these factors can help you make an informed decision.",
          },
          {
            question: "Which University should I select?",
            answer:
              "Selecting a university involves considering factors such as academic reputation, program offerings, location, campus facilities, tuition fees, and available scholarships. It's essential to research and compare multiple universities to find the best fit for your academic and personal needs.",
          },
          {
            question: "Which course should I select?",
            answer:
              "Choosing a course involves considering your interests, career goals, academic strengths, and job market demand. Researching different fields of study, exploring course curriculum, and seeking guidance from academic advisors or professionals in the field can help you make an informed decision.",
          },
          // Add more FAQs as needed
        ],
      },
      {
        id: 2,
        video: "https://www.youtube.com/embed/TTrNb4A4WoE?si=3tVe61RbuUd5JYou",
        thumbnail: "https://img.youtube.com/vi/TTrNb4A4WoE/0.jpg",
        faqs: [
          {
            question: "How much money do I need?",
            answer:
              "The amount of money you need depends on factors such as tuition fees, living expenses, accommodation costs, transportation, health insurance, and personal expenses. It's essential to create a budget and consider all potential costs before studying abroad.",
          },
          {
            question: "How can I avail Full free scholarship?",
            answer:
              "Availing a full free scholarship involves researching scholarship opportunities, meeting eligibility criteria, preparing required documents, submitting applications, and excelling in academic and extracurricular activities. It's essential to start early, explore various scholarship options, and submit high-quality applications.",
          },
          {
            question: "What is the full procedure?",
            answer:
              "The procedure for studying abroad involves several steps, including researching countries and universities, preparing for standardized tests, gathering required documents, applying to universities, obtaining a student visa, arranging accommodation, and planning for arrival. It's essential to stay organized and start the process well in advance.",
          },
          // Add more FAQs as needed
        ],
      },
      {
        id: 3,
        video: "https://www.youtube.com/embed/2kuhXf4PypM?si=9D3MZiaHTusQJEQK",
        thumbnail: "https://img.youtube.com/vi/2kuhXf4PypM/0.jpg",
        faqs: [
          {
            question: "Do I need to prepare my fund?",
            answer:
              "Yes, it's essential to prepare your funds for studying abroad, including tuition fees, living expenses, accommodation costs, transportation, health insurance, and personal expenses. You may also explore scholarship opportunities and part-time job options to support your finances.",
          },
          {
            question:
              "When is the best time to start preparation for studying abroad?",
            answer:
              "The best time to start preparing for studying abroad is at least one year before your intended start date. This allows you ample time to research countries and universities, prepare for standardized tests, gather required documents, and complete the application process.",
          },
          {
            question: "Will I be able to do a job besides studying?",
            answer:
              "Whether you can work while studying abroad depends on the country's regulations and your visa status. Many countries allow international students to work part-time during their studies to support their finances. However, it's essential to check the specific work restrictions and regulations of the country you plan to study in.",
          },
          // Add more FAQs as needed
        ],
      },
      {
        id: 4,
        video: "https://www.youtube.com/embed/2kuhXf4PypM?si=9D3MZiaHTusQJEQK",
        thumbnail: "https://img.youtube.com/vi/2kuhXf4PypM/0.jpg",
        faqs: [
          {
            question: "Is permanent residency a real fact or fantasy?",
            answer:
              "Permanent residency is a real possibility for international students in some countries. However, it typically requires meeting specific eligibility criteria, such as continuous residence, employment, or family ties. It's essential to research the immigration policies of the country you plan to study in and explore options for permanent residency if it aligns with your long-term goals.",
          },
          {
            question: "What will I do when I return to my country?",
            answer:
              "Upon returning to your home country after studying abroad, you can apply the knowledge and skills gained during your studies to pursue career opportunities, contribute to your community, or further your education. It's essential to reflect on your experiences, set goals, and leverage your international education to achieve success in your future endeavors.",
          },
          {
            question: "What is the ROI?",
            answer:
              "ROI, or Return on Investment, refers to the benefits gained from an investment relative to its cost. In the context of studying abroad, ROI encompasses various factors such as academic and personal growth, career opportunities, cultural experiences, and financial outcomes. It's essential to evaluate the potential ROI of studying abroad based on your individual goals and circumstances.",
          },
          // Add more FAQs as needed
        ],
      },
      // Add more videos with respective FAQs as needed
    ],
    []
  );

  useEffect(() => {
    const { id } = params;
    if (id) {
      const id_num = +id;
      const targetAction = actions.find((action) => action.id === parseInt(id));
      if (targetAction) {
        const videoRef = videoRefs.current[id_num - 1];
        if (videoRef) {
          videoRef.scrollIntoView({ behavior: "smooth" });
        }

        const faqRef = faqRefs.current[id_num - 1];
        if (faqRef) {
          faqRef.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  }, [params, actions]);

  const handleClick = (video: string) => {
    const videoId = video.split("/").pop(); // Extract the video ID from the URL
    setSelectedVideo(videoId ?? ""); // Set the video ID
    setIsOpen(true); // Open the modal
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedVideo("");
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:gap-6 mx-[5%] ">
        <p className=" text-3xl font-bold tracking-tight text-primaryColor text-left mt-[40px]  lg:mt-[40px] max-w-7xl ">
          {`Ask Ukway`}
        </p>
        <p className="text-lg">
          {`What’s the best place to study in Australia? What university should I go to in the UK? What’s the difference between studying in Canada and New Zealand? You’ve got the questions and we’ve got the answers. Have a look at our frequently asked questions below and listen to universities and students giving us their answers and opinions.

`}
        </p>
        {actions.map((action, index) => (
          <div
            key={action.id}
            className="relative rounded-md cursor-pointer flex flex-col md:flex-row py-10  md:items-center md:gap-x-6"
          >
            <motion.div
              className="relative rounded-md cursor-pointer flex justify-center "
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              ref={(ref) => (videoRefs.current[index] = ref)}
            >
              <img
                src={action.thumbnail}
                alt={`Thumbnail ${action.id}`}
                className="object-cover rounded-md overflow-hidden h-[330px] w-[300px]  cursor-pointer"
                onClick={() => handleClick(action.video)}
              />
              <div className="absolute inset-0 flex items-center justify-center text-white rounded-md cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                  viewBox="0 0 24 24"
                  stroke="none"
                  className="w-14 h-10 rounded-md bg-[#ff0000]"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 5v14l11-7z"
                  />
                </svg>
              </div>
            </motion.div>
            <div
              className="w-full"
              ref={(ref) => (faqRefs.current[index] = ref)}
            >
              <Faq faqs={action.faqs} />
            </div>
          </div>
        ))}
      </div>
      <ReactModalVideo
        channel="youtube"
        isOpen={isOpen}
        videoId={selectedVideo}
        onClose={handleCloseModal}
      />
      <Form2 />
    </>
  );
};

export default ActionsComponent;
