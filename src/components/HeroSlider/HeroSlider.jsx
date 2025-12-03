import React from "react";
import Slider from "react-slick";
import slide1 from "../../assets/slide-1.jpg";
import slide2 from "../../assets/slide-2.jpg";
import slide3 from "../../assets/slide-3.jpg";
import slide4 from "../../assets/slide-4.jpg";

export default function HeroSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    cssEase: "ease-in-out",
  };
  const slides = [slide1, slide2, slide3, slide4];

  return (
    <div className="slider-container relative mt-16 w-10/12 mx-auto">
      <Slider {...settings}>
        {slides.map((img, index) => (
          <div key={index} className="relative w-full h-150">
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-150 object-cover brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/30"></div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
