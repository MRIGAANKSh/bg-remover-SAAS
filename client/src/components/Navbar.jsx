import React from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';

function Navbar() {

  const {openSignIn}=useClerk();
  const {isSignedIn,user}=useUser()

  return (
    <div className="w-full px-4 py-4 flex items-center justify-between max-w-screen-xl mx-auto">
      {/* Logo */}
      
      {/* Button */}
      <Link to="/">
      <img
        src={assets.logo}
        alt="Logo"
        className="h-8 sm:h-10 md:h-12 object-contain"
      />
      </Link>
      {
        isSignedIn ? <div>

          <UserButton/>
        </div>:<button onClick={()=>openSignIn({})} className="flex items-center gap-1 sm:gap-2 bg-black text-white text-[10px] sm:text-sm md:text-base px-2 sm:px-4 py-1 sm:py-2 rounded-full hover:scale-105 transition-transform duration-200 whitespace-nowrap">
          <span>Get Started</span>
          <img
            src={assets.arrow_icon}
            alt="Arrow Icon"
            className="w-3 sm:w-4 object-contain"
          />
        </button>

      }
      
    </div>
  );
}

export default Navbar;
