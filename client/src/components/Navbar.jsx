import React from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="px-4 mx-4 lg:mx-44 py-4 flex items-center justify-between ">
      {/* Logo */}
      <img
        src={assets.logo}
        alt="Logo"
        className="h-8 sm:h-10 md:h-12 object-contain"
      />
<Link to='/'>
      {/* Button */}
      <button className="flex items-center gap-4  bg-black text-white text-sm sm:text-base px-4 py-2 rounded-full  transform hover:scale-105 transition-transform duration-200">
  Get Started
  
  <img
    src={assets.arrow_icon}
    alt="Arrow Icon"
    className="sm:w-4 w-3 object-contain"
  />
  
  
</button>
</Link>
    </div>
  );
}

export default Navbar;
