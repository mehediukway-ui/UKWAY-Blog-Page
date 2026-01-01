import React from "react";
import Cost from "./cost";

const UkScholarship: React.FC = () => {
  const data = {
    title: "Cost of living in the UK",

    content:
      "Here’s a list of the minimum monthly amount you should expect for living expenses in the UK",
  };

  const expensesData = [
    ["Bills (electric/ gas/ water)", "£40 - £50"],
    ["Food and housekeeping", "£160 - £200"],
    [
      "TV license (mandatory with TV or watching BBC online)",
      "£12.56 (or £150.50 per year)",
      ,
    ],
    ["Mobile phone", "£15 - £50"],
    ["Clothes and shoes", "£25"],
    [
      "Leisure and sports (calculated on membership for the students’ sports centre)",
      "£10 - £20",
      ,
    ],
    ["Books and stationery", "£21"],
    ["Socializing", "£120"],
    [
      "Travel and transport (based on the monthly cost of a student bus pass)",
      "£32",
      ,
    ],
    ["Childcare (if needed)", "£656"],
  ];

  return (
    <>
      <div className="mx-auto py-10 lg:mx-0">
        <h2 className="text-4xl font-bold tracking-tight text-[#000080] sm:text-4xl">
          {data.title}
        </h2>
        <p className="mt-6 text-md  max-w-4xl ">{data.content}</p>
      </div>
      <Cost />
    </>
  );
};

export default UkScholarship;
