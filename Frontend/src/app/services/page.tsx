"use client";
import Faq from "@/components/faq/Faq";
import ExpertGuidance from "@/components/hero/expertguidance";
import ServiceHero from "../../components/services/serviceshero";
import Services from "../../components/topCountry/services/Services";
function page() {
  const faqs = [
    {
      question: "What's the IELTS and PTE Program offered By UkWAY?",
      answer:
        "The IELTS & PTE Program provides a free online course to improve your English language skills, specifically tailored for the IELTS exam.",
    },
    {
      question: "Is the Ielts Course Mandatory for International Students?",
      answer:
        "While not mandatory, the IELTS course is highly recommended as it enhances your English language proficiency, crucial for success in international education.",
    },
    {
      question: "How Can I enroll in the IELTS and PTE Program?",
      answer:
        "You can register for the IELTS course on our website, and you'll receive instructions on accessing the course materials.",
    },
    {
      question: "Are there are experienced instructors for the IELTS course?",
      answer:
        "Yes, the IELTS instructors at UKWAY are experienced in English language education and well-equipped to guide you through the course.",
    },
    // Add more FAQ items...
  ];
  return (
    <>
      <div className="bg-white">
        <ServiceHero />
        <Services />
        <Faq faqs={faqs} />
        <ExpertGuidance />
      </div>
    </>
  );
}

export default page;
