import React from "react";

import ListedBoxItems from "./ListedBoxItems";

const data = [
  {
    title: "IELTS",
    description:
      "Master the International English Language Testing System (IELTS) to unlock global education and career opportunities.",
  },
  {
    title: "PTE",
    description:
      "Excel in the Pearson Test of English (PTE) to demonstrate English proficiency for academic and professional pursuits worldwide.",
  },

  {
    title: "TOEFL",
    description:
      "Conquer the Test of English as a Foreign Language (TOEFL) for admission to English-speaking universities and colleges.",
  },
  {
    title: "GRE",
    description:
      "Ace the Graduate Record Examination (GRE) to pursue graduate and business studies at esteemed institutions globally.",
  },
  {
    title: "GMAT",
    description:
      "Excel in the Graduate Management Admission Test (GMAT) to gain admission to top-tier business schools worldwide.",
  },
  {
    title: "SAT",
    description:
      "Master the Scholastic Assessment Test (SAT) to secure admission to colleges and universities in the United States.",
  },
  {
    title: "YETC",
    description:
      "Prepare for the Youth English Test Certificate (YETC) to assess and certify English proficiency for young learners.",
  },
  {
    title: "Duolingo",
    description:
      "Utilize Duolingo's interactive platform to learn English effectively through gamified lessons and personalized feedback.",
  },
  {
    title: "Spoken English with Phonetics and Phonology",
    description:
      "Enhance spoken English skills by mastering phonetics and phonology, ensuring clear and effective communication.",
  },
];

const IndexPage: React.FC = () => {
  return (
    <div className="py-10 ">
      <h2 className="text-lg ml-1 font-bold tracking-tight text-[#000080] sm:text-2xl">
        {`Types of courses`}
      </h2>
      <ListedBoxItems data={data} />
    </div>
  );
};

export default IndexPage;
