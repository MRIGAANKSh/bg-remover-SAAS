import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../context/appcontext';

function Result() {
  const { resultImage, image, setImage, setResultImage, Removebg } = useContext(AppContext);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);

  // Stop loading only when resultImage is available
  useEffect(() => {
    if (resultImage) setLoading(false);
  }, [resultImage]);

  // Open file dialog
  const handleTryAnother = () => {
    fileInputRef.current.click();
  };

  // Handle new image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLoading(true);
      setImage(file);
      setResultImage(null);
      Removebg(file); // 🟢 This is the key change!
    }
  };

  return (
    <div className="mx-4 lg:mx-32 my-16 min-h-[70vh] flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 w-full max-w-7xl flex flex-col items-center">

        <div className="flex flex-col lg:flex-row justify-center items-start gap-12 w-full">
          {/* Original Image */}
          <div className="flex flex-col items-center w-full max-w-md">
            <p className="mb-4 text-2xl font-semibold text-gray-700 text-center">Original</p>
            {image ? (
              <img
                src={URL.createObjectURL(image)}
                alt="Original"
                className="w-full h-auto rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <p className="text-gray-400">No image uploaded.</p>
            )}
          </div>

          {/* Processed Image */}
          <div className="flex flex-col items-center w-full max-w-md">
            <p className="mb-4 text-2xl font-semibold text-gray-700 text-center">Background Removed</p>
            <div className="w-full min-h-[350px] bg-white rounded-xl shadow-md border border-dashed border-gray-300 flex items-center justify-center p-4">
              {loading ? (
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-violet-600 border-t-transparent"></div>
              ) : resultImage ? (
                <img
                  src={resultImage}
                  alt="Processed"
                  className="w-full h-auto rounded-lg hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <p className="text-gray-400">No Processed Image Found</p>
              )}
            </div>

            {/* Buttons */}
            {!loading && resultImage && (
              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full">
                <button
                  onClick={handleTryAnother}
                  className="px-6 py-2 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition w-full sm:w-auto"
                >
                  Try Another Image
                </button>
                <a
                  href={resultImage}
                  download="processed-image.png"
                  className="px-6 py-2 border border-violet-600 text-violet-600 rounded-xl hover:bg-violet-50 transition w-full sm:w-auto text-center"
                >
                  Download Image
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Hidden Input for Upload */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
    </div>
  );
}

export default Result;
