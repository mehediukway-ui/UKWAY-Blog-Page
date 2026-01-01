import React from "react";
import StoryCard from "./storyCard";
import AppSlider from "../../common/AppSlider";

interface Story {
  bgImage: string;
  quotationImage: string;
  name: string;
  videoLink: string;
  profileImage: string;
  universityName: string;
}

const StoryLayout: React.FC = () => {
  const stories: Story[] = [
    {
      bgImage: "/stories/Fahad.png",
      quotationImage: "stories/Fahad.png",
      name: "Fahad",
      videoLink: "ASZ9qCilLPY",
      profileImage: "/stories/Fahad.png",
      universityName: "University of South Wales",
    },
    {
      bgImage: "/stories/Jahid.png",
      quotationImage: "/stories/Jahid.png",
      name: "Jahid",
      videoLink: "wOhSz2WoI7k",
      profileImage: "/stories/Jahid.png",
      universityName: "University of South Wales",
    },
    {
      bgImage: "/stories/Pranto.png",
      quotationImage: "/stories/Pranto.png",
      name: "Pranto",
      videoLink: "iCkV8QI5pjU",
      profileImage: "/stories/Pranto.png",
      universityName: "University of South Wales",
    },
    {
      bgImage: "/stories/Saadat.png",
      quotationImage: "/stories/Saadat.png",
      name: "Saadat",
      videoLink: "GHvVEu2LcT8",
      profileImage: "/stories/Saadat.png",
      universityName: "University of South Wales",
    },
    {
      bgImage: "/stories/Shaima.png",
      quotationImage: "/stories/Shaima.png",
      name: "Shaima",
      videoLink: "GFgxMlUzKhA",
      profileImage: "/stories/Shaima.png",
      universityName: "University of Chester",
    },
  ];

  return (
    <section className="pt-6 sm:pt-16 block  max-w-7xl mx-auto">
      <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl text-left p-2">
        Success Stories
      </p>{" "}
      <AppSlider>
        {stories.map((story, index) => (
          <StoryCard key={index} stories={story} />
        ))}
      </AppSlider>
    </section>
  );
};

export default StoryLayout;
