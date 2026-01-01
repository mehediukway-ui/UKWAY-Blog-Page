import React from "react";

const WhyEnglish: React.FC = () => {
  const headerData = {
    title: "Why Prepare for the English Test?",
    content:
      "Starting an English Language Test without proper preparation is a bit like trying to find your way through London's complex streets without a map. Just as knowing the city's layout can turn a confusing journey into an enjoyable adventure, getting ready for an English Language Test helps you demonstrate your language skills with confidence and precision. These tests measure a wide range of English abilities, including reading, writing, listening, and speaking, and are essential for anyone looking to study or work where English is the main language. Therefore, thorough preparation not only improves your chances of performing well but also gives you the confidence to participate fully in academic and professional environments.",
  };
  return (
    <>
      <div className="md:flex items-center py-12">
        <div className="sm:mb-10 w-full sm:w-1/2 text-left">
          <p className="text-xl pb-6 font-bold tracking-tight text-primaryColor sm:text-3xl">
            {headerData.title}
          </p>
          <p className="leading-8">{headerData.content}</p>
        </div>
        <div className="w-full sm:w-1/2 sm:px-8 py-8 sm:py-10">
          <img
            src="/english.jpeg"
            alt="language Image"
            className="w-full h-auto rounded-2xl"
          />
        </div>
      </div>
    </>
  );
};

export default WhyEnglish;
