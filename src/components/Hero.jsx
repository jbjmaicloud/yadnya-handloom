import React from "react";
import Slider from "react-slick";
import "./Hero.css";

import banner1 from "../assets/images/banner1.jpg";
import banner2 from "../assets/images/banner2.jpg";
import banner3 from "../assets/images/banner3.jpg";

const Hero = () => {

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    pauseOnHover: false,

    responsive: [
      {
        breakpoint: 768,
        settings: {
          dots: false
        }
      }
    ]
  };

  return (
    <div className="hero-slider">
      <Slider {...settings}>

        <div className="slide">
          <img src={banner1} alt="Banner1" />
        </div>

        <div className="slide">
          <img src={banner2} alt="Banner2" />
        </div>

        <div className="slide">
          <img src={banner3} alt="Banner3" />
        </div>

      </Slider>
    </div>
  );
};

export default Hero;