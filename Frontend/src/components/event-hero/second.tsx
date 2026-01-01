import React from 'react';

const Section3 = () => {
  return (
    <div className="mx-auto max-w-7xl mt-16 px-8 py-16 mx-16 bg-gradient-to-r from-[#001E52]   to-blue-100 rounded-lg shadow-lg">
      {/* Card with different width and height */}
      <div className="flex items-center justify-between mb-8">
        {/* Left side text */}
        <div className="mr-8">
          <p className="text-4xl font-bold text-[#E8A404]">
            Meet The University <br/> Directly
          </p>
        </div>

        {/* Right side icon image and button */}
        <div className="flex items-center">
          {/* Icon image */}
          <img
            src="/section/hiw-down-arrow.svg" // Replace with your actual image path
            alt="Icon 3"
            className="h-20 w-20 mr-4"
          />
          
          {/* Button */}
          <button
            className="bg-blue-900 text-[#E8A404] font-semibold py-3 px-6 rounded-lg hover:bg-blue-800"
          >
            Attend for Free
          </button>
        </div>
      </div>
    </div>
  );
};

export default Section3;