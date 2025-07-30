import React, { useState } from 'react';
import { assets } from '../assets/assets';

function Bgslider() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e) => {
    setSliderPosition(e.target.value);
  };

  return (
    <div className="px-4 lg:px-32 py-20 bg-white">
      {/* Gradient Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 leading-snug
                     bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
        Remove the Background with High <br /> Quality and Accuracy
      </h1>

      {/* Image + Slider Container */}
      <div className="relative w-full max-w-4xl mx-auto aspect-[3/2] overflow-hidden rounded-xl">
        {/* With Background Image */}
        <img
          src={assets.image_w_bg}
          alt="With Background"
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        />

        {/* Without Background Image */}
        <img
          src={assets.image_wo_bg}
          alt="Without Background"
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
        />

        {/* Slider - Centered vertically */}
        <input
          type="range"
          min={0}
          max={100}
          value={sliderPosition}
          onChange={handleSliderChange}
          className="absolute slider top-1/2 left-0 w-full h-1 -translate-y-1/2 appearance-none 
                     bg-gray-300 rounded-lg accent-gray-800 transition-all duration-300 z-20"
        />
      </div>
    </div>
  );
}

export default Bgslider;
