"use client";
import Form2 from "@/components/contact/form2";
import Image from "next/image";
import "tailwindcss/tailwind.css";
import MainTabs from "../../components/tabcomponent/MainTab";
import LanguageHero from "../../components/tabcomponent/languageHero";
import Type from "../../components/tabcomponent/type";
import WhyEnglish from "../../components/tabcomponent/whyEnglish";
function IELTSandPTERoutines() {
  return (
    <>
      <h1 className="visually-hidden">English Language Preparation</h1>
      <h2 className="visually-hidden">UKWAY</h2>

      <LanguageHero />
      <div className=" max-w-7xl  mx-auto">
        <Type />
        <WhyEnglish />
        <div className="flex py-10">
          <div>
            <h2 className="text-3xl py-10 font-bold tracking-tight  text-[#000080] sm:text-4xl">
              {`Score compliances of Englis Exam`}
            </h2>
            <img
              alt="Prepare for the English Test"
              width={500}
              height={500}
              src="/compliances.png"
              className=" rounded-md w-full h-120 object-cover"
            />
          </div>
        </div>
        <MainTabs />
        <Form2 />
      </div>
    </>
  );
}

export default IELTSandPTERoutines;
