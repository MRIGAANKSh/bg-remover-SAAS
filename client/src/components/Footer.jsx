import React from 'react';
import { assets } from '../assets/assets';

function Footer() {
  return (
    <div className="bg-gray-100 py-6 px-8 flex flex-col md:flex-row items-center justify-center md:justify-between text-center md:text-left space-y-6 md:space-y-0 md:space-x-12">
      
      {/* Logo */}
      <img src={assets.logo} alt="Logo" className="w-28 h-auto" />

      {/* Copyright */}
      <p className="text-base md:text-lg text-gray-700 font-semibold">
        &copy; {new Date().getFullYear()} Mrigaankzoro | All rights reserved.
      </p>

      {/* Social Icons */}
      <div className="flex gap-6">
        <img
          src={assets.facebook_icon}
          alt="Facebook"
          className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
        />
        <img
          src={assets.twitter_icon}
          alt="Twitter"
          className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
        />
        <img
          src={assets.google_plus_icon}
          alt="Google Plus"
          className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
        />
      </div>
    </div>
  );
}

export default Footer;
