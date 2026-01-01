import React from "react";
import "react-modal-video/css/modal-video.min.css";
import ImageDisplay from "../../../components/image/ImageDisplay";
interface ReviewCardProps {
  reviews: {
    review: string;
    studentName: string;
    studentImage: string;
  };
}

const ReviewCard: React.FC<ReviewCardProps> = (props) => {
  const { studentImage, review, studentName } = props.reviews;
  const message = '"' + review + '"';
  return (
    <>
      <div className="cursor-pointer hover:scale-105 transform transition duration-300 ease-out my-3 mx-[2%]">
        {" "}
        <div className="relative h-[300px] max-w-[320px] w-80 border-2 rounded-lg">
          <div className="relative story-card w-full h-4/5 p-4 rounded-lg bg-no-repeat cursor-pointer overflow-x-auto overflow-y-scroll">
            {message}
          </div>
          <div className="text bg-grey text-black rounded-lg h-1/5 flex items-center justify-center">
            {" "}
            <div className="flex flex-1 mx-4 gap-x-6 items-center  ">
              <ImageDisplay
                url={`/review/download/${studentImage}`}
                className={"h-10 w-10 rounded-full m-2"}
              />
              <div className="text-sm leading-6">
                <p className="font-semibold text-gray-900">
                  <span className="absolute inset-0" />
                  {studentName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReviewCard;
