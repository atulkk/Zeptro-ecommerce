import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { CgClose } from "react-icons/cg";
import { MdLocationPin } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <div className="bg-white py-3 shadow-2xl sticky top-0 z-40">
      <div className="container-custom flex justify-between items-center">

        {/* Logo + Location */}
        <div className="flex gap-4 lg:gap-7 items-center relative">
          <Link to="/">
            <h1 className="font-bold text-2xl md:text-3xl">
              <span className="text-red-500 font-serif">Z</span>aptro
            </h1>
          </Link>

          {/* Location Trigger - Hidden on mobile */}
          <div
            className="hidden md:flex gap-1 cursor-pointer text-gray-700 items-center"
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            <MdLocationPin className="text-red-600 text-xl" />

            <div className="text-sm leading-tight">
              {location ? (
                <>
                  <p className="font-semibold">
                    {location.city || location.town || location.village}
                  </p>
                  <p className="text-gray-500">{location.state}</p>
                </>
              ) : (
                <p className="font-semibold">Add Address</p>
              )}
            </div>

            <FaCaretDown />
          </div>

          {/* Dropdown */}
          {openDropdown && (
            <div
              className="w-[250px] shadow-2xl z-50 absolute top-14 left-24 border bg-white p-4 rounded-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-semibold text-lg">Change Location</h2>
                <CgClose
                  className="cursor-pointer"
                  onClick={() => setOpenDropdown(false)}
                />
              </div>

              <button
                onClick={getLocation}
                className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-400 cursor-pointer"
              >
                Detect My Location
              </button>
            </div>
          )}
        </div>

        {/* Menu */}
        <div className="flex gap-4 md:gap-7 items-center">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-7 items-center">
            <ul className="flex gap-7 items-center text-lg font-semibold">
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/contact", label: "Contact" },
                { path: "/products", label: "Products" },
              ].map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "border-b-2 border-red-500"
                      : "text-black"
                  }
                >
                  <li>{item.label}</li>
                </NavLink>
              ))}
            </ul>
          </nav>

          {/* Cart */}
          <NavLink to="/cart" className="relative">
            <IoCartOutline className="w-6 h-6 md:w-7 md:h-7" />
            <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white text-xs font-semibold">
              {cartQuantity}
            </span>
          </NavLink>

          {/* Auth */}
          <div className="hidden sm:block">
            <SignedOut>
              <SignInButton className="bg-red-500 text-white py-1 px-3 rounded-md cursor-pointer text-sm" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

          {/* Hamburger Menu - Mobile Only */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center"
          >
            {isMobileMenuOpen ? (
              <CgClose className="w-6 h-6" />
            ) : (
              <GiHamburgerMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Slides in from left */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-2xl z-30 md:hidden transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Menu Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-bold text-lg">Menu</h2>
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <CgClose className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <nav className="p-4">
          <ul className="flex flex-col gap-4">
            {[
              { path: "/", label: "Home" },
              { path: "/about", label: "About" },
              { path: "/contact", label: "Contact" },
              { path: "/products", label: "Products" },
            ].map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-red-500 border-l-4 border-red-500 pl-2 block"
                    : "text-black pl-2 block"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </ul>
        </nav>

        {/* Location Section - Mobile */}
        <div className="border-t p-4">
          <h3 className="font-semibold text-sm mb-3">Location</h3>
          <div
            className="flex gap-2 cursor-pointer text-gray-700 items-center mb-3"
            onClick={() => {
              setOpenDropdown((prev) => !prev);
            }}
          >
            <MdLocationPin className="text-red-600 text-xl" />
            <div className="text-sm leading-tight">
              {location ? (
                <>
                  <p className="font-semibold">
                    {location.city || location.town || location.village}
                  </p>
                  <p className="text-gray-500 text-xs">{location.state}</p>
                </>
              ) : (
                <p className="font-semibold">Add Address</p>
              )}
            </div>
          </div>
          <button
            onClick={() => {
              getLocation();
              setIsMobileMenuOpen(false);
            }}
            className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-400 cursor-pointer text-sm w-full"
          >
            Detect My Location
          </button>
        </div>

        {/* Auth Section - Mobile */}
        <div className="border-t p-4 sm:hidden">
          <SignedOut>
            <SignInButton className="bg-red-500 text-white py-2 px-3 rounded-md cursor-pointer w-full text-center" />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>

      {/* Overlay for Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Navbar;
