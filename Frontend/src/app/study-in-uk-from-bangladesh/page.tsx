"use client";
import StudyRequirementsTable from "@/components/country/requirement/requirement";
import TopCourses from "@/components/country/topcourses";
import TopUniversityUk from "@/components/country/topuni/uniuk";
import Faq from "@/components/faq/Faq";
import ExpertGuidance from "@/components/hero/expertguidance";
import UkScholarship from "@/components/scholarship/countries/UkScholarship";
import WhyChooseUs from "@/components/why/why";
import CostUk from "../../components/cost/uk";
import { CheckIcon } from "@heroicons/react/20/solid";
import CountryHeader from "../../components/countryHeader/countryHeader";
interface TimelineEvent {
  id: number;
  content: string;
  target: string;
  href: string;
  icon: React.ElementType; // Change this line
  iconBackground: string;
}

function UK() {
  const data = {
    title: "Top Courses to Study in the UK",
    subtitle:
      "With world-class universities and experienced faculties, and multiple opportunities in different fields, the UK is a top choice among international students. Know all the popular courses of UK universities so you can make the best of your career choice",
    content: [
      "Business management",
      "Engineering and technology",
      "Medicine",
      "Law",
      "Social Sciences",
      "Media and communication",
    ],
  };
  const timeline: TimelineEvent[] = [
    {
      id: 1,
      content: "World Best Education Quality",
      target: "based education provider",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 2,
      content: "Graduation Completed in Short Time",
      target: "environent to study",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 3,
      content: "Numerous Courses",
      target: "visa after completing the degree",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 4,
      content: "Affordable Tuition Fees",
      target: "work opportunities",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 5,
      content: "Scholarships Opportunities",
      target: "opportunity",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-gray-400",
    },
    {
      id: 6,
      content: "Short time Bank Statement",
      target: "gap accepted",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 7,
      content: "Post Study Work Permit 2 years",
      target: "with family",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 8,
      content: "Airport Pick-Up & ",
      target: "Accommodation Facility",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 9,
      content: "Job ",
      target: "Opportunity",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 10,
      content: "Safe Place ",
      target: "to Live",
      href: "contact",

      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
  ];
  const faqUK = [
    {
      question: "Can international students work on student visas in the UK?",
      answer:
        "Student visas in the UK typically allow limited part-time work, usually up to 20 hours per week during term time and full-time during holidays.",
    },
    {
      question:
        "What is the living cost in the UK for an international student?",
      answer:
        "Living costs in the UK vary depending on the location and lifestyle, but generally range from £12,000 to £15,000 annually for international students.",
    },
    {
      question: "Are UK qualifications recognized internationally?",
      answer:
        "Yes, UK qualifications are widely recognized and respected internationally for their quality and academic standards.",
    },
    {
      question:
        "Are scholarships available for international students in the UK?",
      answer:
        "Yes, various scholarships and funding opportunities are available for international students in the UK, based on merit, need, course of study, and other criteria.",
    },
    {
      question: "Which English test is required to study in the UK?",
      answer:
        "The most commonly accepted English language tests for studying in the UK include IELTS, TOEFL, and Cambridge English exams (such as CAE or CPE).",
    },
  ];
  const headerdata = {
    title: "Study in The UK",
    subtitle:
      "Let's know why Bangladeshi students prefer the UK as a top study destination",
    content:
      "The United Kingdom (UK) is home to some of the world's oldest universities and colleges having their roots in the 12th and 13th centuries. Coming from such a strong legacy, education in the UK has become a benchmark for other countries.",
  };
  return (
    <div className="flex-col items-center justify-center flex w-full mx-auto ">
      <div className="max-w-7xl mx-auto">
        <CountryHeader
          title={headerdata.title}
          subtitle={headerdata.subtitle}
          content={headerdata.content}
        />
        <WhyChooseUs
          title="Why Choose UK?"
          timeline={timeline}
          imageSrc="uk.jpeg"
          alt="study in uk from bangladesh"
        />

        <TopCourses data={data} />
        <UkScholarship />
        <CostUk />
        <TopUniversityUk />
        <StudyRequirementsTable />
        <Faq faqs={faqUK} />
      </div>
      <ExpertGuidance />
    </div>
  );
}

export default UK;
