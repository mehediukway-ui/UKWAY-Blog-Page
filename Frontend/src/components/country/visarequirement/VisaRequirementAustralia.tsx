import React from "react";

interface VisaRequirement {
  visaType: string;
  forWhom: string;
  whenToApply: string;
  arrival: string;
}

interface VisaRequirementsAustraliaProps {
  title: string;
  subtitle: string;
  visaRequirements: VisaRequirement[];
  additionalInfo: string;
  country:string;
}

const VisaRequirementsAustralia: React.FC<VisaRequirementsAustraliaProps> = ({
  title,
  subtitle,
  visaRequirements,
  additionalInfo,
  country,
}) => {
  return (
    <div className="max-w-7xl ">
      <h1 className="text-[30px] text-[#000080] font-semibold">{title}</h1>
      <p className="text-[16px] pb-6 pt-3">{subtitle}</p>
      <div className="overflow-x-auto">
        <table className="min-w-[500px] divide-y divide-gray-200">
          <tbody>
            <tr>
              <td className="py-2 px-4 border-2 sm:py-3 whitespace-nowrap sm:px-6 bg-gray-100 text-[#000080] font-bold">
                Type of student visa
              </td>
              <td className="py-2 px-4 border-2 sm:py-3 whitespace-nowrap sm:px-6 bg-gray-100 text-[#000080] font-bold">
                Who it&#39;s for
              </td>
              <td className="py-2 px-4 border-2 sm:py-3 whitespace-nowrap sm:px-6 bg-gray-100 text-[#000080] font-bold">
                When to Apply
              </td>
              <td className="py-2 px-4 border-2 sm:py-3 whitespace-nowrap sm:px-6 bg-gray-100 text-[#000080] font-bold">
                Arrival in {country}
              </td>
            </tr>
            {visaRequirements.map((requirement, index) => (
              <tr key={index}>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  {requirement.visaType}
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  {requirement.forWhom}
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  {requirement.whenToApply}
                </td>
                <td className="py-2 px-4 border-2 sm:py-3 sm:px-6 bg-white">
                  {requirement.arrival}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="py-4">{additionalInfo}</p>
    </div>
  );
};

export default VisaRequirementsAustralia;
