import Image from "next/image";

function MediumCard({ img, title, country }) {
  return (
    <div
      className="cursor-pointer hover:scale-105
    transform transition duration-300 ease-out
    "
    >
      <div className="relative md:h-[300px]  md:w-80 w-56 h-[180px]">
        <Image src={img} layout="fill" className="rounded-xl object-cover" />÷{" "}
        <div className="h-10"></div>
        <h2 className="absolute bottom-8 left-6 text-white text-lg font-semibold z-10">
          {title}
        </h2>
        
        <h3 className="absolute bottom-2 left-6 pt-2 text-white text-md z-10">
          <div className="flex ">
            <img src="/flag-uk.png" className="w-4 mt-1 h-4 mr-2 z-10 " />
            {country}
          </div>
        </h3>
        <div class="absolute bottom-0 h-16 w-full bg-black bg-opacity-20 rounded-b-xl text-white"></div>
      </div>
    </div>
  );
}

export default MediumCard;
