import React, { useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../context/appcontext.jsx";

function Navbar() {
  const { openSignIn } = useClerk();
  const { isSignedIn, user } = useUser();
  const { credit, loadCreditData } = useContext(AppContext);

  const navigate=useNavigate();

  useEffect(() => {
    if (isSignedIn) {
      loadCreditData();
    }
  }, [isSignedIn]);

  return (
    <div className="w-full px-4 py-4 flex items-center justify-between max-w-screen-xl mx-auto">
      {/* Left: Logo */}
      <Link to="/">
        <img
          src={assets.logo}
          alt="Logo"
          className="h-8 sm:h-10 md:h-12 object-contain hover:scale-105 transition-transform"
        />
      </Link>

      {/* Right Side */}
      {isSignedIn ? (
        <div className="flex items-center gap-4">
          {/* Credit Display */}
          <div className="flex items-center gap-2 border border-gray-300 px-4 py-1 rounded-full">
            <img onClick={()=>navigate('/buy-credit')} src={assets.credit_icon} alt="Credits" className="w-4 h-4" />
            <p className="text-sm font-medium">Credits: {credit}</p>
          </div>
          <p className="text-sm sm:text-base text-gray-800 block truncate max-w-[100px] sm:max-w-none">
            Hi, {user?.firstName ? user.firstName : ""}
          </p>

          {/* User Avatar */}
          <UserButton afterSignOutUrl="/" />
        </div>
      ) : (
        <button
          onClick={() => openSignIn({})}
          className="flex items-center gap-1 sm:gap-2 bg-black text-white text-[10px] sm:text-sm md:text-base px-2 sm:px-4 py-1 sm:py-2 rounded-full hover:scale-105 transition-transform duration-200 whitespace-nowrap"
        >
          <span>Get Started</span>
          <img
            src={assets.arrow_icon}
            alt="Arrow Icon"
            className="w-3 sm:w-4 object-contain"
          />
        </button>
      )}
    </div>
  );
}

export default Navbar;
