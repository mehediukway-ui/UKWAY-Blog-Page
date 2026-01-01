import { useVideoModal } from "@/contexts/VideoModalContext";
import { StaticImageData } from "next/image";
import React from "react";
import { HiPlay } from "react-icons/hi";
import "react-modal-video/css/modal-video.min.css";

interface StoryCardProps {
  stories: {
    bgImage: string;
    quotationImage: string;
    name: string;
    videoLink: string;
    profileImage: string;
    universityName: string;
  };
}

const StoryCard: React.FC<StoryCardProps> = ({ stories }: any) => {
  const { bgImage, name, videoLink, profileImage, universityName } = stories;
  const { openVideoModal } = useVideoModal();
  console.log("bgimage", bgImage);
  return (
    <>
      <div
        className="cursor-pointer hover:scale-105 transform transition duration-300 ease-out my-3"
        onClick={() => openVideoModal(videoLink)}
      >
        <div className="relative h-[350px] w-80 border-2 rounded-lg">
          <div
            className="relative story-card w-full h-4/5 rounded-lg bg-no-repeat cursor-pointer"
            style={{
              display: "flex",
              flexDirection: "column-reverse",
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
            }}
          >
            <div className="absolute  text-white flex m items-center px-3 py-2 rounded-full gap-x-3   bottom-6 left-5 bg-white bg-opacity-10  ">
              <HiPlay className="h-8 w-8 custom-animate-ping duration-4000" />
              Watch their story
            </div>
          </div>
          <div className="text bg-grey text-black rounded-lg h-1/5 flex items-center justify-center">
            {" "}
            <div className="flex flex-1 mx-4 gap-x-6 items-center  ">
              <img
                src={profileImage}
                alt=""
                className="h-10 w-10 rounded-full bg-gray-100 "
              />
              <div className="text-sm leading-6">
                <p className="font-semibold text-gray-900">
                  <span className="absolute inset-0" />
                  {name}
                </p>
                <p className=" text-gray-900">
                  <span className="absolute inset-0" />
                  {universityName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StoryCard;
