import Image from "next/image";

function MediumCard({ image, country }) {
  return (
    <div
      className="cursor-pointer hover:scale-105
    transform transition duration-300 ease-out
    "
    >
      <div className="relative md:h-[300px]  md:w-80 w-56 h-[180px]">
        <Image src={image} layout="fill" sizes="100" className="rounded-xl object-cover" />÷{" "}
        <div className="h-10"></div>
        <h3 className="absolute bottom-4 font-semibold left-6 pt-2 text-white text-md md:text-lg z-10">
          {country}
        </h3>
        <div className="absolute bottom-0 h-16 w-full bg-black bg-opacity-20 rounded-b-xl text-white"></div>
      </div>
    </div>
  );
}

export default MediumCard;
