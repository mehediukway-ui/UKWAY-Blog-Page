import ExpertGuidance from "@/components/hero/expertguidance";
import TopCourses from "@/components/country/topcourses";
import VisaRequirementsTable from "@/components/country/visarequirement/VisaRequirementTable";
import { CheckIcon } from "@heroicons/react/20/solid";
import WhyChooseUs from "@/components/why/why";
import CostToStudy from "@/components/cost/CostToStudy";
import CountryHeader from "@/components/countryHeader/countryHeader";

function US() {
  const data = {
    title: "Top Courses to Study in the US",
    subtitle:
      "With world-class universities and experienced faculties, and multiple opportunities in different fields, the UK is a top choice among international students. Know all the popular courses of UK universities so you can make the best of your career choice",
    content: [
      "Engineering",
      "Health Science",
      "Computer Science",
      "Business Management	",
      "Information Technology",
      "Physics",
    ],
  };

  const timeline = [
    {
      id: 1,
      content: "Renowned for its",
      target: "research-focused education",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 2,
      content: "Diverse and secure",
      target: "study locales",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 3,
      content: "Opportunities for a 2-year",
      target: "Post-Completion Optional Practical Training (OPT) visa",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 4,
      content: "Extensive options for full/part-time",
      target: "work during studies",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 5,
      content: "Potential avenues for",
      target: "Permanent Residency (PR)",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-gray-400",
    },
    {
      id: 6,
      content: "Consideration of",
      target: "study gaps",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 7,
      content: "Possibility to",
      target: "travel with family",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
  ];

  //VISA

  const title = "Student visa requirements for the US";
  const subtitle =
    "Here's an overview of the types of study visas and their application requirements:";

  function classNames(...classes: any[]) {
    return classes.filter(Boolean).join(" ");
  }

  const headerdata = {
    title: "Study in The US",
    subtitle:
      "Let's know why Bangladeshi students prefer the US as a top study destination",
    content:
      "The United States (USA) boasts a rich academic tradition, with some of the world's most prestigious universities and colleges tracing their origins back to the 17th and 18th centuries. With such a formidable historical foundation, education in the USA has established itself as a global standard, attracting students from around the world.",
  };
  const visadata = {
    visaRequirementsData: [
      {
        key: "1",
        visaType: "F-1 Visa",
        forWhom: "Academic and Language Students",
        whenToApply: "As soon as accepted to a U.S. school",
        arrivalInUSA: "Up to 30 days before the program start date",
      },
    ],
    content: `It's important to note that these timelines are general guidelines, and
    it's advisable for students to check with the respective embassy or
    immigration authorities for the most accurate and up-to-date
    information. Additionally, the arrival dates may vary, and students
    should plan accordingly to allow sufficient time for settling in and
    attending any required orientations.`,
  };
  const costStudyData = {
    title: "Cost to study in the US",
    details:
      "Your expenditure on tuition fees depends on the type of qualification and university or school you opt for. There are many high-ranking universities and colleges in the US with their own fee structures. Here's the basic cost of studying.",
    costData: [
      { courseLevel: "UG", estimateCourse: "$25,000 - $50,000 per year" },
      { courseLevel: "MS", estimateCourse: "$30,000 - $50,000 per year" },
      { courseLevel: "PhD", estimateCourse: "$30,000 - $50,000 per year" },
    ],
    additionalInfo:
      "*Please note that: all figures are indicative and PhD costs might differ as fully funded options are also available in the US If you want to bring down your educational expenses, it is best to apply to various scholarships available for Bangladeshi students. Read more here.",
  };

  return (
    <div className="pt-[5%]">
      <CountryHeader
        title={headerdata.title}
        subtitle={headerdata.subtitle}
        content={headerdata.content}
      />
      <TopCourses data={data} />
      <WhyChooseUs
        title="Why Choose US?"
        timeline={timeline}
        imageSrc="us.jpeg"
        alt="study in USA with scholarship from Bangladesh"
      />
      <VisaRequirementsTable
        data={visadata.visaRequirementsData}
        content={visadata.content}
      />
      <CostToStudy {...costStudyData} />

      <ExpertGuidance />
    </div>
  );
}

export default US;
