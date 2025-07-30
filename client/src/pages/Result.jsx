import React, { useState, useEffect } from 'react';
import { assets } from '../assets/assets';

function Result() {
  const [loading, setLoading] = useState(true);
  const [processedImage, setProcessedImage] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProcessedImage(assets.image_wo_bg);
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mx-4 lg:mx-32 my-16 min-h-[70vh] flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* Row for both image blocks */}
        <div className="flex flex-col lg:flex-row justify-center items-start gap-12 w-full">
          {/* Original Image */}
          <div className="flex flex-col items-center w-full max-w-md">
            <p className="mb-4 text-2xl font-semibold text-gray-700 text-center">
              Original
            </p>
            <img
              src={assets.image_w_bg}
              alt="Original"
              className="w-full h-auto rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Processed Image */}
          <div className="flex flex-col items-center w-full max-w-md">
            <p className="mb-4 text-2xl font-semibold text-gray-700 text-center">
              Background Removed
            </p>
            <div className="w-full min-h-[350px] bg-white rounded-xl shadow-md border border-dashed border-gray-300 flex items-center justify-center p-4">
              {loading ? (
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-violet-600 border-t-transparent"></div>
              ) : (
                <img
                  src={processedImage}
                  alt="Background Removed"
                  className="w-full h-auto rounded-lg hover:scale-105 transition-transform duration-300"
                />
              )}
            </div>

            {/* Buttons */}
            {!loading && (
              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full">
                <button className="px-6 py-2 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition w-full sm:w-auto">
                  Try Another Image
                </button>
                <a
                  href={processedImage}
                  download
                  className="px-6 py-2 border border-violet-600 text-violet-600 rounded-xl hover:bg-violet-50 transition w-full sm:w-auto text-center"
                >
                  Download Image
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Result;
