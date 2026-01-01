import React from "react";
import Faq from "@/components/faq/Faq";

const Faqs = () => {
  const faqData = [
    {
      question:
        "What are the top benefits of studying abroad in countries like the UK, USA, and Canada?",
      answer:
        "The primary benefits include access to world-class education, a wide variety of course options, enhanced language skills, cultural exposure, international career opportunities, cutting-edge research and innovation, high quality of life, expansive networking opportunities, financial aid options, and pathways to immigration.",
    },
    {
      question:
        "How do degrees from the UK, USA, and Canada provide a competitive edge in the global job market?",
      answer:
        "Degrees from these countries are globally recognised for their academic excellence and rigorous standards. Graduates are often sought after by employers for their comprehensive education, practical skills, and adaptability to diverse work environments.",
    },
    {
      question:
        "Can studying abroad offer course options and specializations not available in my home country?",
      answer:
        "Absolutely. The UK, USA, and Canada offer a plethora of courses and specializations across various fields, many of which may not be available or as extensively covered in other countries. This allows students to pursue their interests and career goals more precisely.",
    },
    {
      question:
        "How can studying in an English-speaking country improve my language skills?",
      answer:
        "Immersion in an English-speaking environment enables students to enhance their language proficiency through daily interaction and academic studies. This practical exposure improves both formal and colloquial English, invaluable for global communication.",
    },
    {
      question:
        "What kind of cultural exposure can I expect from studying abroad, and how does it contribute to personal growth?",
      answer:
        "Students gain exposure to diverse cultures, traditions, and viewpoints, fostering personal growth by developing empathy, flexibility, and a global mindset. This broadened perspective is crucial in today's interconnected world.",
    },
    {
      question:
        "How does graduating from a prestigious institution abroad enhance my career opportunities?",
      answer:
        "A degree from a renowned institution signals to employers a high level of education and the ability to thrive in challenging environments. It often leads to better job prospects, higher starting salaries, and faster career progression.",
    },
    {
      question:
        "What research and innovation opportunities are available to students in these countries?",
      answer:
        "The UK, USA, and Canada are leaders in research and innovation across many sectors. Students can engage in cutting-edge projects, work with top academics and industry professionals, and access state-of-the-art facilities and resources.",
    },
    {
      question:
        "Can you describe the quality of life for students in the UK, USA, and Canada?",
      answer:
        "These countries offer a high standard of living, with excellent healthcare, safety, and a multitude of recreational activities. Campuses are equipped with modern amenities, and cities are student-friendly, enhancing the overall educational experience.",
    },
    {
      question:
        "What networking opportunities will I have while studying abroad?",
      answer:
        "Students can build a diverse network of contacts, including peers from around the world, professors, and professionals through internships and industry events. These connections can provide career guidance, job opportunities, and lasting friendships.",
    },
    {
      question:
        "Are there scholarships or financial aid options available for international students in these countries, and how can they help?",
      answer:
        "Many institutions offer scholarships and financial aid specifically for international students, based on merit or financial need. These can significantly reduce tuition fees and living expenses, making higher education more accessible.",
    },
  ];

  return (
    <div>
      <Faq faqs={faqData} />
    </div>
  );
};

export default Faqs;
