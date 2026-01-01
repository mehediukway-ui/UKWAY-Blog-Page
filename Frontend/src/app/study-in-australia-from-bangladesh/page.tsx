"use client";
import StudyRequirementsTable from "@/components/country/requirement/requirementaus";
import TopCourses from "@/components/country/topcourses";
import VisaRequirementsAustralia from "@/components/country/visarequirement/VisaRequirementAustralia";
import CountryHeader from "@/components/countryHeader/countryHeader";
import Faq from "@/components/faq/Faq";
import ExpertGuidance from "@/components/hero/expertguidance";
import AusScholarship from "@/components/scholarship/countries/AusScholarship";
import WhyChooseUs from "@/components/why/why";
import { CheckIcon } from "@heroicons/react/20/solid";
import CostToStudyInAustralia from "@/components/cost/CostToStudyInAustralia";
function Australia() {
  const data = {
    title: "Top Courses to Study in the AUS",
    subtitle:
      "With world-class universities and experienced faculties, and multiple opportunities in different fields, the UK is a top choice among international students. Know all the popular courses of UK universities so you can make the best of your career choice",
    content: [
      "Engineering",
      "Health and Medicine",
      "Agriculture Science",
      "Business Studies",
      "Information Technology",
      "Arts and Design",
    ],
  };
  const faqAustralia = [
    {
      question:
        "Can international students work on student visas in Australia?",
      answer:
        "Yes, international students in Australia can work part-time during the academic year and full-time during scheduled breaks.",
    },
    {
      question:
        "What is the living cost in Australia for an international student?",
      answer:
        "The living cost for international students in Australia varies depending on the location and lifestyle, but generally ranges from AUD 20,000 to AUD 35,000 annually.",
    },
    {
      question: "Are Australian qualifications recognized internationally?",
      answer:
        "Yes, Australian qualifications are recognized and respected internationally for their high academic standards.",
    },
    {
      question:
        "Are scholarships available for international students in Australia?",
      answer:
        "Yes, there are various scholarships available for international students in Australia, offered by universities, government bodies, and other organizations.",
    },
    {
      question: "Which English test is required to study in Australia?",
      answer:
        "The most commonly accepted English language tests for studying in Australia are IELTS, TOEFL, PTE Academic, and Cambridge English exams (such as CAE or CPE).",
    },
  ];

  const timeline = [
    {
      id: 1,
      content: "Leading provider of",
      target: "research-based education",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 2,
      content: "Safe and picturesque",
      target: "study environments",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 3,
      content: "Post-Study Work (PSW) ",
      target: "visa for 2 years after completing the degree",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 4,
      content: "Ample opportunities for ",
      target: "full/part-time work during studies",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 5,
      content: "Pathways to",
      target: "Permanent Residency (PR)",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-gray-400",
    },
    {
      id: 6,
      content: "Flexibility with ",
      target: "study gap acceptance",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 7,
      content: "Option to",
      target: "travel with family",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
  ];

  const title = "Student visa requirements for the Australia";
  const subtitle =
    "Here's an overview of the types of study visas and their application requirements:";

  const headerdata = {
    title: "Study in The Australia",
    subtitle:
      "Let's know why Bangladeshi students prefer the Australia as a top study destination",
    content:
      "Australia is home to a diverse and vibrant academic landscape, featuring renowned universities and colleges that have evolved over the years. With origins dating back to the 19th and 20th centuries, the country's educational institutions have solidified their reputation as leading contributors to global learning. As a result, studying in Australia has become a sought-after choice for students worldwide.",
  };
  const visaData = {
    title: "Visa Requirements for Australia",
    subtitle:
      "Here are the general guidelines for student visa requirements in Australia:",
    visaRequirements: [
      {
        visaType: "Subclass 500 Visa",
        forWhom: "Full-time students undertaking registered courses",
        whenToApply: "Ideally 3 months before the course starts",
        arrival: "Up to 90 days before the course starts",
      },
      // Add more visa requirements as needed
    ],
    country: "Australia",

    additionalInfo:
      "It's important to note that these timelines are general guidelines, and it's advisable for students to check with the respective embassy or immigration authorities for the most accurate and up-to-date information. Additionally, the arrival dates may vary, and students should plan accordingly to allow sufficient time for settling in and attending any required orientations.",
  };
  // Define the props object containing all the data
  const costDataProps = {
    title: "Cost to study in the Australia",
    subtitle:
      "Your expenditure on tuition fees depends on the type of qualification and university or school you opt for. There are many high-ranking universities and colleges in the Australia with their own fee structures. Here's the basic cost of studying.",
    costData: [
      { courseLevel: "UG", estimateCourse: "AUD 20,000 - AUD 45,000 per year" },
      { courseLevel: "MS", estimateCourse: "AUD 22,000 - AUD 50,000 per year" },
      {
        courseLevel: "PhD",
        estimateCourse: "AUD 25,000 - AUD 55,000 per year",
      },
    ],
    additionalInfo:
      "*Please note that: all figures are indicative and PhD costs might differ as fully funded options are also available in the Australia If you want to bring down your educational expenses, it is best to apply to various scholarships available for Bangladeshi students. Read more here.",
  };
  return (
    <div className="pt-[5%]">
      <CountryHeader
        title={headerdata.title}
        subtitle={headerdata.subtitle}
        content={headerdata.content}
      />
      <TopCourses data={data} />
      <AusScholarship />
      <WhyChooseUs
        title="Why Choose Australia?"
        timeline={timeline}
        imageSrc="australia.jpeg"
        alt="study in australia from bangladesh with scholarship"
      />
      <VisaRequirementsAustralia {...visaData} />
      <CostToStudyInAustralia {...costDataProps} />
      <StudyRequirementsTable />
      <Faq faqs={faqAustralia} />
      <ExpertGuidance />
    </div>
  );
}

export default Australia;
