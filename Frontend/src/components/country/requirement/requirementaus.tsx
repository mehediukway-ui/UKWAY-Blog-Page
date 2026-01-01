import React from "react";

const MinimumRequirement: React.FC = () => {
  const studyFields = [
    {
      category: "Business and Economics",
      programs: [
        "Bachelor of Commerce (Math compulsory)",
        "Bachelor of Hotel Management (No math)",
      ],
    },
    {
      category: "Masters",
      programs: [
        "GMAT (Graduate Management Admissions Test)",
        "MBA (Work Experience)",
      ],
    },
    {
      category: "MBBs",
      programs: [
        "Interview and completion of a Medical pre-admission test such as the GAMSAT or MCAT to the top 1% of school leavers. This equates to 13 points from A Levels.",
      ],
    },
    {
      category: "ENGLISH",
      programs: [
        "Masters: 6.5 no band less than 6.0",
        "Honors: 6.0 no band less than 5.5",
        "Diploma: 6.0(5.5)/5.5(5.0)",
      ],
    },
    {
      category: "Engineering and Technology",
      programs: ["Mathematics, Physics, and Chemistry Compulsory"],
    },
    {
      category: "Architecture and Building",
      programs: [
        "Master of Urban and Regional Planning (2 years of work experience)",
      ],
    },
    {
      category: "LAW",
      programs: [],
    },
    {
      category: "Science",
      programs: [],
    },
    {
      category: "Humanities, Social Science and Education",
      programs: [],
    },
    {
      category: "Health",
      programs: ["Nursing (Vetassess)"],
    },
  ];

  return (
    <>
      <p className="text-[30px]  py-6 font-bold tracking-tight text-primaryColor sm:text-4xl">
        Minimum Requirements
      </p>
      <div className="overflow-x-auto ">
        <table className="min-w-1/2 bg-white border border-gray-300 text-sm w-full">
          <thead>
            <tr className="bg-white">
              <th className="py-2 px-4 border-b border-r whitespace-nowrap">
                Level (Courses)
              </th>
              <th className="py-2 px-4 border-b border-r whitespace-nowrap">
                English Requirement
              </th>
              <th className="py-2 px-4 border-b border-r whitespace-nowrap">
                Academic Qualifications
              </th>
            </tr>
          </thead>
          <tbody>
            {studyFields.map((row, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-gray-100" : "bg-white"}
              >
                <td className="py-2 px-4 border-b border-r">{row.category}</td>
                <td className="py-2 px-4 border-b border-r">
                  {row.programs[0]}
                </td>
                <td className="py-2 px-4 border-b border-r">
                  {row.programs.slice(1).join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default MinimumRequirement;
