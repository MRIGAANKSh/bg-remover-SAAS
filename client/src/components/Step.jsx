import React from 'react';
import { assets } from '../assets/assets';

function Step() {
  return (
    <div className="mx-4 lg:mx-44 py-20 xl:py-40">
      {/* Gradient Text Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-16 leading-snug
                     bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
        Steps to Remove Background <br /> Image in Seconds
      </h1>

      {/* Step Boxes */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-8">
        {/* Step 1 */}
        <div className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-lg max-w-md
                        hover:scale-105 hover:shadow-2xl hover:bg-gray-50 transition-transform duration-300">
          <img src={assets.upload_icon} alt="Upload Icon" className="w-16 h-16" />
          <div>
            <p className="text-xl font-semibold mb-2">Upload Image</p>
            <p className="text-gray-600">Upload the image whose background you want to remove.</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-lg max-w-md
                        hover:scale-105 hover:shadow-2xl hover:bg-gray-50 transition-transform duration-300">
          <img src={assets.remove_bg_icon} alt="Remove BG Icon" className="w-16 h-16" />
          <div>
            <p className="text-xl font-semibold mb-2">Remove Background</p>
            <p className="text-gray-600">Our AI will instantly remove the background for you.</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-lg max-w-md
                        hover:scale-105 hover:shadow-2xl hover:bg-gray-50 transition-transform duration-300">
          <img src={assets.download_icon} alt="Download Icon" className="w-16 h-16" />
          <div>
            <p className="text-xl font-semibold mb-2">Download Image</p>
            <p className="text-gray-600">Download the image with background removed in seconds.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step;
