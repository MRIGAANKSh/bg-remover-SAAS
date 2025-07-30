import React from 'react';
import { assets } from '../assets/assets';

function Upload() {
  return (
    <div className="min-h-[40vh] flex flex-col justify-center items-center bg-white px-4 py-10">
      {/* Gradient heading */}
     <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        See The Magic ,Now..
      </h1>

      {/* Upload Button */}
      <div className="flex justify-center items-center mt-2">
        <input className="hidden" type="file" id="upload1" />
        <label
          htmlFor="upload1"
          className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-300 text-sm"
        >
          <img className="w-4 h-4" src={assets.upload_btn_icon} alt="Upload Icon" />
          <p className="m-0 font-medium">Upload your image</p>
        </label>
      </div>
    </div>
  );
}

export default Upload;
