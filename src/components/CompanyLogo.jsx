import React from 'react';
import logo_1 from "../assets/images/brand-slider-logo/Slider-logo-1.jpg";
import logo_2 from "../assets/images/brand-slider-logo/Slider-logo-2.jpg";
import logo_3 from "../assets/images/brand-slider-logo/Slider-logo-3.jpg";
import logo_4 from "../assets/images/brand-slider-logo/Slider-logo-4.jpg";
import logo_5 from "../assets/images/brand-slider-logo/Slider-logo-5.jpg";
import logo_6 from "../assets/images/brand-slider-logo/Slider-logo-6.jpg";
import logo_7 from "../assets/images/brand-slider-logo/Slider-logo-7.jpg";
import logo_8 from "../assets/images/brand-slider-logo/Slider-logo-8.jpg";
import logo_9 from "../assets/images/brand-slider-logo/Slider-logo-9.jpg";
import logo_10 from "../assets/images/brand-slider-logo/Slider-logo-10.jpg";
import logo_11 from "../assets/images/brand-slider-logo/Slider-logo-11.jpg";
import logo_12 from "../assets/images/brand-slider-logo/Slider-logo-12.jpg";
import logo_13 from "../assets/images/brand-slider-logo/Slider-logo-13.jpg";




const sliderCSS = `
  .slider {
    overflow: hidden;
    background: #fff;
    padding: 20px 0;
  }

  .slide-track {
    display: flex;
    width: calc(250px * 26); /* 13 logos repeated twice */
    animation: scroll 40s linear infinite;
  }

  .slide {
    height: 100px;
    width: 250px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 10px;
  }

  .slide img {
    width: 100%;
    height: auto;
    object-fit: contain;
    filter: grayscale(100%);
    transition: filter 0.3s ease;
  }

  .slide img:hover {
    filter: grayscale(0%);
  }

  @keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
`;

function CompanyLogo() {
  const logos = [
    logo_1, logo_2, logo_3, logo_4, logo_5, logo_6, logo_7,
    logo_8, logo_9, logo_10, logo_11, logo_12, logo_13
  ];
  
  const repeatedLogos = [...logos, ...logos];

  return (
    <>
      <style>{sliderCSS}</style>

      <div className="slider">
        <div className="slide-track">
          {repeatedLogos.map((imgSrc, index) => (
            <div className="slide" key={index}>
              <img src={imgSrc} alt={`Logo ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CompanyLogo;
