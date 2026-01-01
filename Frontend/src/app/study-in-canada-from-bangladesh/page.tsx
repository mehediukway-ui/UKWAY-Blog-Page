import React from "react";
import { CheckIcon } from "@heroicons/react/20/solid";
import CanadaScholarship from "@/components/scholarship/countries/CanadaScholarship";
import ExpertGuidance from "@/components/hero/expertguidance";
import WhyChooseUs from "@/components/why/why";
import CountryHeader from "@/components/countryHeader/countryHeader";
import VisaRequirementsAustralia from "@/components/country/visarequirement/VisaRequirementAustralia";
import CostToStudyIn from "@/components/cost/CostToStudyInAustralia";

function Canada() {
  const timeline = [
    {
      id: 1,
      content: "Excellence in",
      target: "research-oriented education",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 2,
      content: "Safe and attractive",
      target: "study environments",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 3,
      content: "Post-Graduation Work Permit (PGWP) for up to",
      target: "3 years",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
    {
      id: 4,
      content: "Substantial part-time",
      target: "work opportunities during studies",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-blue-500",
    },
    {
      id: 5,
      content: "Clear pathways to",
      target: "Permanent Residency (PR)",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-gray-400",
    },
    {
      id: 6,
      content: "Acceptance of",
      target: "study gaps",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-yellow-500",
    },
    {
      id: 7,
      content: "Provision for",
      target: "traveling with family",
      href: "contact",
      icon: CheckIcon,
      iconBackground: "bg-primaryColor",
    },
  ];

  const headerdata = {
    title: "Study in The Canada",
    subtitle:
      "Let's know why Bangladeshi students prefer the Canada as a top study destination",
    content:
      "Canada hosts a dynamic and inclusive academic environment, with its prestigious universities and colleges tracing their roots back to the 18th and 19th centuries. Shaped by a rich history, the Canadian education system has gained international acclaim, making Canada an appealing destination for students seeking high-quality education on a global scale.",
  };

  const visaData = {
    title: "Visa Requirements for Canada",
    subtitle:
      "Here are the general guidelines for student visa requirements in Canada:",
    visaRequirements: [
      {
        visaType: "Study Permit",
        forWhom: "Students attending designated learning institutions",
        whenToApply: "As soon as accepted to a Canadian institution",
        arrival:
          "As early as 30 days before the program starts (with a valid study permit)",
      },
      // Add more visa requirements as needed
    ],
    country: "Canada",
    additionalInfo:
      "It's important to note that these timelines are general guidelines, and it's advisable for students to check with the respective embassy or immigration authorities for the most accurate and up-to-date information. Additionally, the arrival dates may vary, and students should plan accordingly to allow sufficient time for settling in and attending any required orientations.",
  };
  const costDataProps = {
    title: "Cost to study in Canada",
    subtitle:
      "Your expenditure on tuition fees depends on the type of qualification and university or school you opt for. There are many high-ranking universities and colleges in Canada with their own fee structures. Here's the basic cost of studying.",
    costData: [
      { courseLevel: "UG", estimateCourse: "CAD 20,000 - CAD 35,000 per year" },
      { courseLevel: "MS", estimateCourse: "CAD 22,000 - CAD 40,000 per year" },
      {
        courseLevel: "PhD",
        estimateCourse: "CAD 20,000 - CAD 45,000 per year",
      },
    ],
    additionalInfo:
      "*Please note that: all figures are indicative and PhD costs might differ as fully funded options are also available in Canada. If you want to bring down your educational expenses, it is best to apply to various scholarships available for Bangladeshi students. Read more here.",
  };
  return (
    <div className="pt-[5%]">
      <CountryHeader
        title={headerdata.title}
        subtitle={headerdata.subtitle}
        content={headerdata.content}
      />
      <CanadaScholarship />
      <WhyChooseUs
        title="Why Choose Canada?"
        timeline={timeline}
        imageSrc="canada.jpeg"
        alt="study in canada from bangladesh with scholarship"
      />

      <VisaRequirementsAustralia {...visaData} />
      <CostToStudyIn {...costDataProps} />
      <ExpertGuidance />
    </div>
  );
}

export default Canada;
