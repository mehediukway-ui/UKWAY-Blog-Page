import Image from "next/image";
import React from "react";

const WhoWeAre = () => {
  return (
    <div className="flex flex-col mt-[40px] gap-4">
      <div className="text-[36px] font-bold tracking-tight text-primaryColor sm:text-4xl">
        {`Who We Are`}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col w-full mt-2 gap-5">
          <h3 className="text-[20px] text-primaryColor">{`Welcome to UK Way – Your Bridge to a Brighter Future`}</h3>
          <p>
            {`UK Way is your trusted partner in achieving your academic
            aspirations in the UK, USA, Australia and Canada. Guided by our core
            principles of empathy, integrity, excellence, inclusivity, and
            innovation, we offer unmatched support and bespoke guidance. We
            expertly navigate the intricacies of international education,
            ensuring a seamless transition from initial inquiry to securing
            visas, financing solutions, and pre-departure preparations. Begin
            this transformative j ourney with UK Way and realise your full
            potential. We invite you to contact us today to begin your journey
            toward a promising future.`}
          </p>
        </div>
        <div className="w-full">
          <img
            src="/uk.jpeg"
            className="w-full h-[300px] rounded-2xl"
            alt="study abroad consultancy in Bangladesh"
            width={500}
            height={500}
          />
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
