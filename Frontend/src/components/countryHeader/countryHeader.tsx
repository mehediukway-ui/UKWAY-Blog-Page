import React from "react";
interface headerData {
  title: string;
  subtitle: string;
  content: string;
}
const CountryHeader: React.FC<headerData> = ({ title, subtitle, content }) => {
  return (
    <div className="relative isolate text-wrap bg-white  w-full rounded-2xl flex  items-center">
      <img
        src="/images/preloader-logo.png"
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />

      <div className="mx-auto lg:mx-0 max-w-4xl text-left">
        <h2 className="text-2xl font-bold tracking-tight text-[#000080] sm:text-4xl">
          {title}
        </h2>
        <h3 className="mt-6 text-md leading-8 font-semibold">{subtitle}</h3>
        <p className="mt-6 text-md leading-8">{content}</p>
      </div>
    </div>
  );
};

export default CountryHeader;
