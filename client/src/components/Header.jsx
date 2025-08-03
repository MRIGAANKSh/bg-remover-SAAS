import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { AppContext } from '../context/appcontext.jsx';

function Header() {

  const {Removebg}=useContext(AppContext)

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#f6f9ff] to-white flex items-center">
      <div className="max-w-full px-4 mx-4 lg:mx-44 py-4 flex flex-col-reverse md:flex-row items-center justify-between gap-15">
        
        {/* Left Side - Text & Upload */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
            Remove the <br />
            <span className="text-blue-600">background</span> from <br />
            images for free.
          </h1>

          <p className="text-gray-600 text-base md:text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime cumque eos exercitationem,
            enim accusamus maiores ipsum temporibus, qui nemo dolorum, quo incidunt in laboriosam harum?
          </p>

          <div className="flex flex-col items-center md:items-start gap-3">
            <input onChange={(e)=>Removebg(e.target.files[0])} className="hidden" accept='image/*' type="file" id="upload1" />
            <label
              htmlFor="upload1"
              className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-3 shadow-lg transition"
            >
              <img className="w-5 h-5" src={assets.upload_btn_icon} alt="Upload Icon" />
              <p className="m-0">Upload your image</p>
            </label>
          </div>
        </div>

        {/* Right Side - Image with increased spacing */}
        <div className="flex-1 flex items-center justify-center md:ml-16 lg:ml-24">
          <img
            src={assets.header_img}
            alt="Header Illustration"
            className="w-full max-w-sm md:max-w-md lg:max-w-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default Header;
