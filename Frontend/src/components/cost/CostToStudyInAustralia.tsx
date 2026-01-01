import React from "react";

interface CostToStudyInAustraliaProps {
  title: string;
  subtitle: string;
  costData: { courseLevel: string; estimateCourse: string }[];
  additionalInfo: string;
}

const CostToStudyInAustralia: React.FC<CostToStudyInAustraliaProps> = ({
  title,
  subtitle,
  costData,
  additionalInfo,
}) => {
  return (
    <div className="max-w-7xl  ">
      <h1 className="text-[30px] text-[#000080] font-semibold">{title}</h1>
      <p className="text-[16px] pb-6 pt-3">{subtitle}</p>
      <div className="overflow-x-auto">
        <table className="min-w-[500px] divide-y divide-gray-200">
          <tbody>
            <tr>
              <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-gray-100 text-[#000080] font-bold">
                Course Level
              </td>
              <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-gray-100 text-[#000080] font-bold">
                Estimate Course
              </td>
            </tr>
            {costData.map((item, index) => (
              <tr key={index}>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  {item.courseLevel}
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  {item.estimateCourse}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="py-6 text-[16px]">{additionalInfo}</p>
    </div>
  );
};

export default CostToStudyInAustralia;
