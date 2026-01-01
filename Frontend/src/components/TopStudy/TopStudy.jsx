import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./CarouselComponent.css";

const data = [
  { image: "3.jpeg", country: "Study in United Kingdom", href:"uk" },
  // { image: "1.jpeg", country: "Study in Ireland", href:"uk" },
  // { image: "2.jpeg", country: "Study in New Zealand", href:"uk" },
  { image: "4.jpeg", country: "Study in USA", href:"us" },
  { image: "5.webp", country: "Study in Australia", href:"australia" },
  { image: "6.jpeg", country: "Study in Canada", href:"canada" },
];

const CarouselComponent = () => {
  const settings = {
    className: "center variable-width",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    variableWidth: true,
    slidesToShow: 1,
    speed: 500,
    rows: 1,
  };

  return (
    <div className="pt-6 sm:pt-16">
      <h2 className="sm:text-4xl text-3xl text-primaryColor font-bold mb-2 rounded ">Explore Countries</h2>
      <p className="mb-10 text-[#4b5563">
      Don&#39;t settle for ordinary. Dive into extraordinary opportunities by exploring countries with us. Immerse in global classrooms, embrace the unknown, and let the world become your classroom. Your extraordinary future awaits!
      </p>
      <div className="w-full hit flex-nowrap">
        <Slider {...settings}>
          {data.map((item, index) => (
            <a href={item.href} key={index} className="max-w-[568px]">
              <div className="mx-4 relative">
                <img
                  src={`/${item.image}`}
                  alt={`Image ${index + 1}`}
                  className="object-cover rounded-3xl h-[266px] md:h-[300px] "
                />
                <div className="overlay rounded-b-3xl"></div>
                <h3 className="absolute text-white bottom-4 left-8 text-md md:text-lg lg:text-2xl font-semibold">
                  {item.country}
                </h3>
              </div>
            </a>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default CarouselComponent;
