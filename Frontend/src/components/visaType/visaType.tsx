import React from "react";

const ResponsiveTable = () => {
  const title = "Student visa requirements for the UK";
  const subtitle =
    "Here's an overview of the types of study visas and their application requirements:";
  const linkText = "Gov.Uk";
  const linkUrl = "https://www.gov.uk/";

  return (
    <>
      <div className="max-w-7xl pt-16">
        <h1 className="text-[30px] text-[#000080] font-semibold">{title}</h1>
        <p className="text-[16px] pb-6 pt-3">{subtitle}</p>
        <div className="overflow-x-auto">
          <table className="min-w-[500px] divide-y divide-gray-200">
            <tbody>
              <tr>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-gray-100 text-[#000080] font-bold">
                  Type of student visa
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Tier 4 (General) student visa
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Short-term study visa
                </td>
              </tr>
              <tr>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-gray-100 text-[#000080] font-bold">
                  Who it&#39;s for
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Students aged 16 or over who have been offered a place in a
                  course at a UK educational institution with a valid Tier 4
                  sponsor
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Students who have offered a place in a short-term course in
                  the UK, such as an English language course or training course
                </td>
              </tr>
              <tr>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-gray-100 text-[#000080] font-bold">
                  When to apply
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Three months before the start of your course
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Three months before your date of travel to the UK
                </td>
              </tr>
              <tr>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-gray-100 text-[#000080] font-bold">
                  Arrival in the UK
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Up to one week before if your course lasts six months or
                  fewer. Up to one month before if your course lasts more than
                  six months
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  Depends on your nominated travel dates
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="py-6 text-[16px]">
          {linkText && (
            <>
              *For detailed information, please visit the{" "}
              <a href={linkUrl} className="text-blue-600 hover:text-blue-800">
                {linkText}
              </a>{" "}
              website
            </>
          )}
        </p>
        <p className="py-4">
          {`It's important to note that these timelines are general guidelines, and it's advisable for students to check with the respective embassy or immigration authorities for the most accurate and up-to-date information. Additionally, the arrival dates may vary, and students should plan accordingly to allow sufficient time for settling in and attending any required orientations.`}
        </p>
      </div>
    </>
  );
};

export default ResponsiveTable;
