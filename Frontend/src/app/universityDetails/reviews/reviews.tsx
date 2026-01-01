import React from "react";
import ReviewCard from "./reviewCard";
import AppSlider from "@/components/common/AppSlider";
import ImageDisplay from "@/components/image/ImageDisplay";
import ReviewSlider from "@/components/common/ReviewSlider";
const Reviews = ({ reviews }: any) => {
  return (
    <div className="max-w-[500px] ">
      <h2 className="sm:text-3xl text-2xl text-primaryColor font-bold mb-2 rounded ">
        Student Reviews
      </h2>
      <ReviewSlider>
        {reviews.map((review: any, index: number) => (
          <ReviewCard reviews={review} key={index} />
        ))}
      </ReviewSlider>
    </div>
  );
};

export default Reviews;
