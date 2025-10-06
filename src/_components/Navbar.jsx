"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import {
  IoHome,
  IoInformationCircle,
  IoSettingsSharp,
  IoPricetag,
  IoHelpCircle,
} from "react-icons/io5";

// Define the navigation links with icons for the mobile menu
const navLinks = [
  { name: "Home", href: "#home", icon: IoHome },
  { name: "About Us", href: "#about", icon: IoInformationCircle },
  { name: "Our Services", href: "#services", icon: IoSettingsSharp },
  { name: "Pricing", href: "#pricing", icon: IoPricetag },
  { name: "FAQ", href: "#faq", icon: IoHelpCircle },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="flex justify-between items-center py-3 px-4 bg-white shadow-md sticky top-0 z-50">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image src="/logo.png" alt="Logo" width={100} height={120} />
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-6">
          <li>
            <Link
              href="#home"
              className="font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="#about"
              className="font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="#services"
              className="font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              Our Services
            </Link>
          </li>
          <li>
            <Link
              href="#pricing"
              className="font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              Pricing
            </Link>
          </li>
          <li>
            <Link
              href="#faq"
              className="font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              FAQ
            </Link>
          </li>
        </ul>

        {/* Get Quote Button (Desktop) */}
        <div className="hidden md:block">
          <button
            className="bg-red-700 mr-[12px] text-white font-bold py-2 px-6 rounded-full 
                       transition-all duration-300 hover:text-red-600 hover:bg-white"
            style={{
              boxShadow: "0 0 15px 4px rgba(150, 68, 68, 0.8)",
            }}
          >
            Get A Quote
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="Toggle Menu">
            <FiMenu size={28} className="text-red-600" />
          </button>
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 md:hidden ${
          isOpen ? "bg-opacity-60 z-40" : "bg-opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      <div
        className={`fixed top-0 right-0 h-full w-4/5 max-w-xs bg-[#FFF0F0] shadow-xl 
                   transform transition-transform duration-300 ease-in-out md:hidden z-50 ${
                     isOpen ? "translate-x-0" : "translate-x-full"
                   }`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center mb-12">
            <div className="flex flex-col">
              <span className="font-bold text-lg">COMPANY</span>
              <span className="text-sm text-gray-500"><Image src="/logo.png" alt="Logo" width={100} height={120} /></span>
            </div>
            <button onClick={toggleMenu} aria-label="Close Menu">
              <FiX size={28} className="text-red-500" />
            </button>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-col space-y-7">
            {navLinks.map((link) => {
              const isActive = link.name === "Home";
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`flex items-center space-x-4 text-lg font-medium transition-colors ${
                      isActive
                        ? "text-red-500"
                        : "text-gray-800 hover:text-red-500"
                    }`}
                    onClick={toggleMenu}
                  >
                    <link.icon size={24} />
                    <span>{link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Contact Button */}
          <div className="mt-auto">
            <button
              className="w-full bg-red-500 text-white font-bold py-3 px-6 rounded-full 
                         text-lg shadow-lg hover:bg-red-600 transition-colors"
            >
              CONTACT US
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
