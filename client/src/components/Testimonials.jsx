import React from 'react';
import { testimonialsData } from '../assets/assets';

function Testimonials() {
  return (
    <div className="bg-gradient-to-br from-gray-100  py-20 px-6">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">
        Customer Testimonials
      </h1>

      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-10">
        {testimonialsData.map((item, index) => (
          <div
            key={index}
            className="w-full sm:w-[350px] md:w-[320px] lg:w-[340px] bg-white shadow-xl rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300"
          >
            <p className="text-4xl text-gray-400 mb-4">❝</p>
            <p className="text-gray-700 mb-6 italic">"{item.text}"</p>

            <div className="flex items-center justify-center gap-4">
              <img
                src={item.image}
                alt={item.author}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-semibold text-gray-800">{item.author}</p>
                <p className="text-sm text-gray-500">{item.jobTitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
