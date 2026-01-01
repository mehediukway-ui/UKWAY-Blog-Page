"use client";
import Offerings from "@/components/home-components/offerings";
import Partners from "@/components/home-components/partner";
import FloatingPhone from "@/components/phoneNumbers/phoneNumbers";
import StoryLayout from "@/components/home-components/stories/storyLayout";
import Universities from "@/components/topCountry/Universities";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import ExpertGuidance from "../components/hero/expertguidance";
import CustomHero from "../components/hero/hero";
import Search from "./search/page";
import WhoWeAre from "@/components/hero/whoweare";
import Youtube from "@/components/hero/youtube";
import HowCanWeHelp from "@/components/home-components/howCanWeHelp";
// import Events from "@/components/hero/events";
// import Youtube from "@/components/hero/youtube";
export default function Home() {
  return (
    <>
      <CustomHero />
      <div className="  shadow border-[#001480]  mx-auto text-black px-4 lg:px-32 py-8 space-y-8">
        <div className="font-semibold text-2xl">
          {"Search for UK courses and scholarships"}
        </div>
        <Search />
      </div>
      <div className="mx-[5%] lg:mx-auto max-w-7xl">
        <WhoWeAre />
        <Offerings />
        <HowCanWeHelp />
        <StoryLayout />
        {/* <Universities /> */}
        {/* <Youtube />       */}
        {/* <Events /> */}
        <Partners />
        <ExpertGuidance />
        <FloatingPhone />
        <FloatingWhatsApp
          phoneNumber={"+880 1620 353926"}
          accountName={"Ukway Support"}
          className="max-w-sm"
        />
      </div>
    </>
  );
}
