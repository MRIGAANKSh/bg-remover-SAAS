import React, { useContext } from 'react';
import { assets, plans } from '../assets/assets';
import { AppContext } from '../context/appcontext';

function BuyCredit() {

  const {BuyCredit}=useContext(AppContext);

  return (
    <div className="mx-4 lg:mx-44 my-12 min-h-[70vh]">
      {/* Heading */}
      <div className="text-center mb-14">
        <button className="px-5 py-2 border border-black text-black rounded-full text-sm mb-3 hover:bg-black hover:text-white transition">
          Our Plans
        </button>
        <h1 className="text-3xl sm:text-4xl font-bold text-black">
          Choose the plan that's right for you
        </h1>
      </div>

      {/* Plan Cards */}
      <div className="grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-2xl transition duration-300 ease-in-out flex flex-col items-center text-center"
          >
            <img
              src={assets.logo}
              alt="Plan Icon"
              className="w-24 h-24 mb-6"
            />
            <p className="text-lg sm:text-xl font-semibold text-black mb-2">
              Plan #{item.id}
            </p>
            <p className="text-gray-700 text-sm sm:text-base mb-4">
              {item.desc}
            </p>
            <p className="text-xl sm:text-2xl font-bold text-black mb-6">
              ${item.price}
              <span className="text-sm sm:text-base font-medium text-gray-600">
                {' '} / {item.credits} credits
              </span>
            </p>
            <button onClick={BuyCredit} className="px-5 py-2 border border-black text-black rounded-lg hover:bg-black hover:text-white transition">
              Get Credits
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BuyCredit;
