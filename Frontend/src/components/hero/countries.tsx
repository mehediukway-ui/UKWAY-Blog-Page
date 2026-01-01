"use client";
"use client";
import { useInView } from "react-intersection-observer";
import React from "react";
import TopStudy from "@/components/TopStudy/TopStudy";
import CountryCard from "@/components/CountryCard";
import TopCountry from "@/components/topCountry/Universities";
import VarsityCard from "@/components/VarsityCard";
function Home() {
  const data = [
    { image: "/3.jpeg", country: "Study in United Kingdom" },
    { image: "/1.jpeg", country: "Study in Ireland" },
    { image: "/2.jpeg", country: "Study in New Zealand" },
    { image: "/4.jpeg", country: "Study in USA" },
    { image: "/5.webp", country: "Study in Australia" },
    { image: "/6.jpeg", country: "Study in Canada" },
  ];
  const [ref, inView] = useInView({
    triggerOnce: true,
  });

  const universities = [
    {
      src: "/destination/Coventry_University_1232a9d1b0.jpg",
      varsity: "Coventry University",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_Bath_ed8814cef3.jpg",
      varsity: "University of Bath",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_Bolton_e7f6868630.jpg",
      varsity: "University of Bolton",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_brighton_d478adbb03.jpg",
      varsity: "University of Brighton",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_Exeter_7ba6942d2a.jpg",
      varsity: "University of Exeter",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_Glasgow_ec1bc73f7c.jpg",
      varsity: "University of Glasgow",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_Liverpool_d6d9b35e34.jpg",
      varsity: "University of Liverpool",
    },
    {
      src: "/destination/University_of_Portsmouth_311f342e50.jpg",
      varsity: "University of Portsmouth",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_Roehampton_330496fb70.jpg",
      varsity: "University of Roehampton",
      country: "United Kingdom",
    },
    {
      src: "/destination/University_of_South_Wales_e9ef3917bb.jpg",
      varsity: "University of South Wales",
      country: "United Kingdom",
    },
    // Add more objects with src and varsity properties as needed
  ];

  return (
    <div
      className={`m-auto max-w-7xl transform transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      ref={ref}
    >
      <div className="hidden lg:block">
        <TopStudy />
        <TopCountry />
      </div>

      <section className="pt-6 sm:pt-16 block lg:hidden max-w-7xl sm:mx-3">
        <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl text-left">
          Explore Top Study Destinations
        </p>
        <p className="mt-6 text-md leading-8 tracking-tight text-gray-600 text-left">
          Don&#39;t settle for ordinary. Dive into extraordinary opportunities
          by exploring countries with us. Immerse in global classrooms, embrace
          the unknown, and let the world become your classroom. Your
          extraordinary future awaits!
        </p>
        <div className="flex space-x-3 overflow-scroll scrollbar-hide -ml-3 p-3 ">
          {data?.map((item) => (
            <CountryCard
              key={item.image}
              image={item.image}
              country={item.country}
            />
          ))}
        </div>
      </section>
      <section className="pt-6 sm:pt-16 block lg:hidden max-w-7xl sm:mx-3">
        <p className="mt-2 text-3xl font-bold tracking-tight text-primaryColor sm:text-4xl text-left">
          Explore Top Study Destinations
        </p>
        <p className="mt-6 text-md leading-8 tracking-tight text-gray-600 text-left">
          Don&#39;t settle for ordinary. Dive into extraordinary opportunities
          by exploring countries with us. Immerse in global classrooms, embrace
          the unknown, and let the world become your classroom. Your
          extraordinary future awaits!
        </p>
        <div className="flex space-x-3 overflow-scroll scrollbar-hide -ml-3 p-3 ">
          {universities?.map((item) => (
            <VarsityCard
              key={item.src}
              title={item.varsity}
              img={item.src}
              country={item.country}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
