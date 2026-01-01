// components/HeroSection.tsx
import React, { useState } from "react";
import Image from "next/image";
import ImageDisplay from "@/components/image/ImageDisplay";

interface HeroSectionProps {
  universityImage: string;
  universityName: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  universityImage,
  universityName,
}) => {
  return (
    <>
      <h1 className="text-2xl py-2 pl-4 text-[#001580] font-bold">
        {`UK>`}
        {universityName}
      </h1>
      <div className="hero-section px-2  h-96">
        <div className="h-80 ">
          <ImageDisplay
            url={`/university/download/${universityImage}`}
            className={"w-full h-80 object-cover rounded-md "}
          />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
