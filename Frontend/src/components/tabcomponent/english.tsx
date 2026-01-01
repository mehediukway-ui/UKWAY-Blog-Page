import React, { useState } from "react";

const pteData = [
  { day: "Friday", session: "Core Session", time: "10:30-12:30pm" },
  { day: "Saturday", session: "Core Session", time: "10:30-12:30pm" },
  {
    day: "Saturday",
    session: "Grammar & Pronunciation session",
    time: "4-6pm",
  },
  {
    day: "Tuesday",
    session: "Practice & Reinforcement session",
    time: "6:30-8:30pm",
  },
];
const EnglishTab = () => {
  const [activeTab, setActiveTab] = useState("tabs-home03");

  const handleTabClick = (tabId: any, event: any) => {
    event.preventDefault();
    setActiveTab(tabId);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto py-[40px]">
        <div className="bg-white p-6 rounded-lg">
          <p className="text-gray-900">
            {`Spoken English with Phonetics and Phonology studies how English sounds are made and understood, alongside the rules that organise these sounds. Phonetics examines the physical aspects of these sounds, including how they're produced and heard. Phonology focuses on how these sounds form patterns that change meaning in words. This study helps improve pronunciation and understanding of different accents, making it useful for anyone looking to speak English more clearly, especially non-native speakers and language teachers. It combines practical speaking exercises with learning about English's sound system.`}{" "}
          </p>
          <br />
        </div>
      </div>
    </>
  );
};

export default EnglishTab;
