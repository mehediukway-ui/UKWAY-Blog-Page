import { useVideoModal } from "@/contexts/VideoModalContext";
import React from "react";
import AppSlider from "../common/AppSlider";

const Youtube: React.FC<{}> = () => {
  const { openVideoModal } = useVideoModal();

  const actions = [
    {
      id: 1,
      video: "https://www.youtube.com/embed/2kuhXf4PypM?si=9D3MZiaHTusQJEQK",
      thumbnail: "https://img.youtube.com/vi/2kuhXf4PypM/0.jpg",
    },
    {
      id: 2,
      video: "https://www.youtube.com/embed/TTrNb4A4WoE?si=3tVe61RbuUd5JYou",
      thumbnail: "https://img.youtube.com/vi/TTrNb4A4WoE/0.jpg",
    },
    {
      id: 3,
      video: "https://www.youtube.com/embed/BL4pXN1SkQo?si=BBAm_pOx60y9EJ1J",
      thumbnail: "https://img.youtube.com/vi/BL4pXN1SkQo/0.jpg",
    },
    {
      id: 4,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      thumbnail: "https://img.youtube.com/vi/zekVXZrtZmc/0.jpg",
    },
    {
      id: 4,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      thumbnail: "https://img.youtube.com/vi/zekVXZrtZmc/0.jpg",
    },
    {
      id: 4,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      thumbnail: "https://img.youtube.com/vi/zekVXZrtZmc/0.jpg",
    },
    {
      id: 4,
      video: "https://www.youtube.com/embed/zekVXZrtZmc?si=SAYn6U0cCC6gbv6k",
      thumbnail: "https://img.youtube.com/vi/zekVXZrtZmc/0.jpg",
    },
  ];

  const handleClick = (video: string) => {
    const videoId = video.split("/").pop();
    openVideoModal(videoId ?? "");
  };

  return (
    <>
      <p className=" text-3xl font-bold tracking-tight text-primaryColor text-left mt-[40px]  lg:mt-[160px] max-w-7xl pb-10">
        {`Consultant's Advice`}
      </p>
      <AppSlider>
        {actions.map((action, index) => (
          <div
            key={index}
            className=" min-w-[300px] relative rounded-md cursor-pointer"
            onClick={() => handleClick(action.video)}
          >
            <img
              src={action.thumbnail}
              alt={`Thumbnail ${action.id}`}
              className="object-contain rounded-md overflow-hidden h-[250px]  cursor-pointer"
            />
            <div className="absolute inset-0 flex items-center justify-center  text-white rounded-md cursor-pointer">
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
          </div>
        ))}
      </AppSlider>
    </>
  );
};

export default Youtube;
