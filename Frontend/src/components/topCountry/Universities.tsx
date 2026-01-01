import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./CarouselComponent.css";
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
];

const CarouselComponent = () => {
  const settings = {
    className: "center variable-width",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 4,
    speed: 500,
  };

  return (
    <div className="pt-6 sm:pt-16">
      <h2 className="sm:text-4xl text-3xl text-primaryColor font-bold mb-2 pt-5 rounded ">
        Discover Top Universities
      </h2>
      <p className="mb-10">
        We’re partnered with over 120 world-class education providers
      </p>
      <div className="w-full">
        <Slider {...settings}>
          {universities.map((image, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden max-w-[280px] mx-12 relative"
            >
              <img
                src={`${image.src}`}
                alt={`Image ${index + 1}`}
                className="w-full h-[300px] object-cover"
              />
              <div className="overlay"></div>
              <h2 className="absolute bottom-10 left-6 text-white text-lg font-semibold">
                {image.varsity}
              </h2>
              <h3 className="absolute bottom-3 left-6 pt-2 text-white text-md">
                <div className="flex">
                  <img src="/flag-uk.png" className="w-4 mt-1 h-4 mr-2" />
                  {image.country}
                </div>
              </h3>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default CarouselComponent;
