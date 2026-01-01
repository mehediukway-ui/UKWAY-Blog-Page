// components/UniversityDetails.tsx
import React from "react";
import Reviews from "./reviews/reviews";
import {
  AcademicCapIcon,
  ClockIcon,
  CurrencyDollarIcon,
  IdentificationIcon,
  BookOpenIcon,
  CurrencyEuroIcon,
  LightBulbIcon,
  QuestionMarkCircleIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";

interface UniversityDetailsProps {
  universityData: {
    id: string;
    createdAt: string;
    updatedAt: string;
    countryName: string;
    universityName: string;
    established: number;
    location: string;
    intake: string;
    courses: string[];
    fees: string;
    englishRequirements: string;
    scholarship: string;
    accommodation: string;
    partTimeJobPossibility: string;
    whyThisUniversity: string;
    universityImage: string;
    reviews: Array<{
      id: string;
      createdAt: string;
      updatedAt: string;
      studentName: string;
      review: string;
      studentImage: string;
    }>;
  };
}

const UniversityDetails: React.FC<UniversityDetailsProps> = ({
  universityData,
}) => {
  const detailsList = [
    {
      icon: <AcademicCapIcon className="h-5 w-5  inline mr-2" />,
      label: "Country:",
      value: universityData.countryName,
    },
    {
      icon: <IdentificationIcon className="h-5 w-5  inline mr-2" />,
      label: "Established:",
      value: universityData.established,
    },
    {
      icon: <IdentificationIcon className="h-5 w-5  inline mr-2" />,
      label: "Location:",
      value: universityData.location,
    },
    {
      icon: <ClockIcon className="h-5 w-5  inline mr-2" />,
      label: "Intake:",
      value: universityData.intake,
    },
    {
      icon: <BookOpenIcon className="h-5 w-5  inline mr-2" />,
      label: "Courses:",
      value: (
        <ul className=" pl-16">
          {universityData.courses.map((course, index) => (
            <li key={index} className="flex items-center"> <CheckBadgeIcon className="h-5 w-5 mr-1"/> {course}</li>
          ))}
        </ul>
      ),
    },
    {
      icon: <CurrencyDollarIcon className="h-5 w-5  inline mr-2" />,
      label: "Fees:",
      value: universityData.fees,
    },
    {
      icon: <IdentificationIcon className="h-5 w-5  inline mr-2" />,
      label: "English Requirements:",
      value: universityData.englishRequirements,
    },
    {
      icon: <CurrencyEuroIcon className="h-5 w-5  inline mr-2" />,
      label: "Scholarship:",
      value: universityData.scholarship,
    },
    {
      icon: <LightBulbIcon className="h-5 w-5  inline mr-2" />,
      label: "Accommodation:",
      value: universityData.accommodation,
    },
    {
      icon: <ClockIcon className="h-5 w-5  inline mr-2" />,
      label: "Part-Time Job Possibility:",
      value: universityData.partTimeJobPossibility,
    },
    {
      icon: <QuestionMarkCircleIcon className="h-5 w-5  inline mr-2" />,
      label: "Why This University:",
      value: universityData.whyThisUniversity,
    },
  ];

  return (
    <div className="university-details flex flex-col lg:flex-row lg:space-x-8  mx-10 ">
      <div className=" w-full lg:w-[50%]">
        <h2 className="sm:text-4xl text-3xl text-primaryColor font-semibold  mb-2 rounded ">
          About Universities
        </h2>
        <ul className="text-lg">
          {detailsList.map((item, index) => (
            <li key={index} className="py-1">
              {item.icon} <span>{item.label} </span>
              {item.value}
            </li>
          ))}
        </ul>
      </div>
      <div className=" w-full lg:w-[50%] pt-10 lg:pt-0">
        <Reviews reviews={universityData.reviews} />
      </div>
    </div>
  );
};

export default UniversityDetails;
