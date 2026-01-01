import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

interface AppSliderProps {
  children: React.ReactNode;
  slidesToShowMobile?: number;
  slidesToShowMedium?: number;
  slidesToShowLarge?: number;
}

const AppSlider: React.FC<AppSliderProps> = ({
  children,
  slidesToShowMobile = 1, // Default value for slidesToShowMobile
  slidesToShowMedium = 2, // Default value for slidesToShowMedium
  slidesToShowLarge = 3, // Default value for slidesToShowLarge
}) => {
  const settings = {
    className: "center variable-width", // Apply CSS class to the slider
    centerMode: true,
    dots: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: slidesToShowLarge, // Default value for slidesToShow (for unspecified screen sizes)
    speed: 500,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024, // Medium screen breakpoint
        settings: {
          slidesToShow: slidesToShowMedium, // Use slidesToShowMedium for medium screens
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768, // Mobile screen breakpoint
        settings: {
          slidesToShow: slidesToShowMobile, // Use slidesToShowMobile for mobile screens
          slidesToScroll: 1,
          centerMode: false,
        },
      },
    ],
  };

  const nextPrevbuttonStyle = {
    background: "#142AF4",
    height: "40px",
    width: "40px",
    zIndex: 10,
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const SampleNextArrow = ({ className, style, onClick }: any) => (
    <div className={className} style={nextPrevbuttonStyle} onClick={onClick} />
  );

  const SamplePrevArrow = ({ className, style, onClick }: any) => (
    <div className={className} style={nextPrevbuttonStyle} onClick={onClick} />
  );

  return (
    <div className="slider-container px-[20px]">
      <Slider
        nextArrow={<SampleNextArrow />}
        prevArrow={<SamplePrevArrow />}
        {...settings}
      >
        {children}
      </Slider>
    </div>
  );
};

export default AppSlider;
