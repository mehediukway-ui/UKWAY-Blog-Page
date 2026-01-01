"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faClock } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const ActionsComponent: React.FC<{}> = () => {
  const router = useRouter();
  const actions = [
    {
      id: 1,
      video: "https://www.youtube.com/embed/2kuhXf4PypM?si=9D3MZiaHTusQJEQK",
      caption: "Why do you need a consultant?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p2.webp",
      thumbnail: "/p4.webp",
    },
    {
      id: 2,
      video: "https://www.youtube.com/embed/TTrNb4A4WoE?si=3tVe61RbuUd5JYou",
      caption: "How to make your journey smooth?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p2.webp",
      thumbnail: "/p2.webp",
    },
    {
      id: 3,
      video: "https://www.youtube.com/embed/BL4pXN1SkQo?si=BBAm_pOx60y9EJ1J",
      caption: "How do we support our students?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p4.webp",
      thumbnail: "/p4.webp",
    },
    {
      id: 4,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "Why should you select a course first?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/thumb.jpeg",
    },
    {
      id: 5,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "How to choose a country?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/p2.webp",
    },
    {
      id: 6,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "How to choose a university?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/p2.webp",
    },
    {
      id: 7,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "Which documents will you always need?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/thumb.jpeg",
    },
    {
      id: 8,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "Intakes in countries.",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/thumb.jpeg",
    },
    {
      id: 9,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "Procedure of any country?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/thumb.jpeg",
    },
    {
      id: 10,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "Funding/Bank support.",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/thumb.jpeg",
    },
    {
      id: 11,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "What Do you think about studying abroad?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/thumb.jpeg",
    },
    {
      id: 12,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      caption: "Why should you choose UKWAY?",
      time: "3 minutes",
      author: "Rajib Hussain",
      profileImage: "/p1.jpeg",
      thumbnail: "/thumb.jpeg",
    },
  ];

  const handleClick = (id: number) => {
    router.push(`/challenges/${id}`);
  };
  return (
    <>
      <p className=" text-3xl font-bold tracking-tight text-primaryColor text-left mt-[40px] max-w-7xl pb-10">
        Challanges to study abroad
      </p>
      <div className="flex space-x-3 overflow-scroll scrollbar-hide ">
        {actions.map((action, index) => (
          <motion.div
            key={action.id}
            className="border border-gray-300 min-w-[300px] relative rounded-md cursor-pointer"
            whileHover={{
              y: -10,
              transition: { duration: 0.3 },
            }}
            style={{ zIndex: actions.length - index }}
            onClick={() => handleClick(action.id)}
          >
            <img
              src={action.thumbnail}
              alt="Thumbnail"
              className="mb-2 rounded-md overflow-hidden h-[250px] object-cover"
            />
            <div className="px-4 py-3">
              <div className="flex items-center mb-2">
                <img
                  src={action.profileImage}
                  alt="Profile"
                  className="w-4 h-4 rounded-full mr-2"
                />
                <p className="text-sm">{action.author}</p>
              </div>
              <h3 className="text-lg font-semibold mb-2">{action.caption}</h3>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faClock} className="mr-2" />
                  <p className="text-sm">{action.time}</p>
                </div>
                <button className="bg-[#001580] text-white px-2 py-2 rounded-md text-[12px] flex items-center">
                  Watch Now
                  <FontAwesomeIcon icon={faPlay} className="ml-2" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default ActionsComponent;
