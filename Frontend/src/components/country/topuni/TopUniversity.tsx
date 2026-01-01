import React from "react";

interface ScholarshipData {
  data: any[][]; // Assuming the data is a nested array
}

const Scholarship: React.FC<ScholarshipData> = ({ data }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-1/2 bg-white border border-gray-300 text-sm w-3/4">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b border-r">S.No.</th>

            <th className="py-2 px-4 border-b border-r">Institution</th>
            <th className="py-2 px-4 border-b border-r">
              QS Ranking 2023(Globally)
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((rowData, rowIndex) => (
            <tr
              key={rowIndex}
              className={rowIndex % 2 === 0 ? "bg-gray-100" : "bg-white"}
            >
              <td className="py-2 px-4 border-b border-r text-center">
                {rowData[0]}
              </td>
              <td className="py-2 px-4 border-b border-r text-center">
                {rowData[1]}
              </td>
              <td className="py-2 px-4 border-b border-r text-center">
                {rowData[2]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Scholarship;
