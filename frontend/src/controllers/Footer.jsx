import React from "react";
import { FaArrowRight } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500 bg-gray-100">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-8">
        
        {/* Logo & Description */}
        <div className="md:max-w-md text-center md:text-left">
          <span className="text-2xl font-bold tracking-wide text-gray-800">
            Roomora
          </span>
          <p className="mt-4 sm:mt-6 text-sm leading-relaxed">
            Discover the world’s most extraordinary places to stay, from 
            boutique hotels to luxury villas and private islands.
          </p>
        </div>

        {/* Links & Newsletter */}
        <div className="flex-1 flex flex-col sm:flex-row md:flex-row items-start md:justify-end gap-10 sm:gap-12">
          
          {/* Company Links */}
          <div className="text-center sm:text-left">
            <h2 className="font-semibold mb-4 sm:mb-5 text-gray-800">Company</h2>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-blue-600">Home</a></li>
              <li><a href="#" className="hover:text-blue-600">About us</a></li>
              <li><a href="#" className="hover:text-blue-600">Contact us</a></li>
              <li><a href="#" className="hover:text-blue-600">Privacy policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="w-full sm:w-auto text-center sm:text-left">
            <h2 className="font-semibold text-gray-800 mb-4 sm:mb-5">
              Subscribe to our newsletter
            </h2>
            <div className="text-sm space-y-3">
              <p className="max-w-xs mx-auto sm:mx-0">
                The latest news, articles, and resources, sent to your inbox weekly.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <input
                  className="border border-gray-300 placeholder-gray-500 focus:ring-2 focus:ring-blue-600 outline-none w-full sm:w-64 h-9 rounded px-3"
                  type="email"
                  placeholder="Enter your email"
                />
                <button className="bg-blue-600 flex items-center justify-center gap-2 hover:bg-blue-700 transition text-white px-5 h-9 rounded w-full sm:w-auto">
                  Subscribe
                  <FaArrowRight className="transition-all" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <p className="pt-6 text-center text-xs sm:text-sm pb-5 text-gray-600">
        Copyright 2024 ©{" "}
        <a href="https://prebuiltui.com" className="text-blue-600 hover:underline">
          Roomora
        </a>
        . All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
