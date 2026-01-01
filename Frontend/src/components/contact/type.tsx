import ListedBoxItems from "../tabcomponent/ListedBoxItems";
import React from "react";

const data = [
  {
    title: "UK",
    description: "1st Floor, Unit 1-3, Dumballs Road, CF10 5FG, Cardiff, UK.",
  },
  {
    title: "Bangladesh",
    description:
      "Level - 4, Keari Plaza, Sat Masjid Road, Dhanmondi - 15, Dhaka-1209",
  },
];

const Type = () => {
  return (
    <div className="py-10 w-full">
      <h2 className="text-lg ml-1 font-bold tracking-tight text-[#000080] sm:text-2xl">
        {`Our offices`}
      </h2>
      <div className="my-6 ml-1 text-lg leading-8 text-gray-600">
        {`Connect with our leading education agency in Bangladesh, specialising in guiding students to pursue higher studies in the UK, US, and Canada. Your gateway to top universities and a bright academic future awaits. Call or Visit us today!`}
      </div>
      <ListedBoxItems data={data} />
    </div>
  );
};

export default Type;
