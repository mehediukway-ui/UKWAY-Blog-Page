import React from "react";
import ImageDisplay from "../image/ImageDisplay";

interface SearchResult {
  id: number;
  createdAt: string;
  title: string;
  universityImage: string;
  universityName: string;
}

interface SearchResultProps {
  data: SearchResult;
}

const SearchResult: React.FC<SearchResultProps> = ({ data }) => {
  return (
    <div className="hover:cursor-pointer w-full ">
      <div className="bg-white my-6 flex flex-col justify-center shadow-md rounded-md overflow-hidden border-2 border-transparent hover:border-[#001580] ">
        <ImageDisplay
          url={`/university/download/${data?.universityImage}`}
          className="h-40 w-full object-cover hover:scale-110 transition duration-200"
        />
        <div className="p-4 flex justify-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800 capitalize">
              {data.universityName}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResult;
