import React from "react";
import facebook from "./../../assets/facebook.png";
import linkedin from "./../../assets/linkedin.png";
import youtube from "./../../assets/youtube.png";
import instagram from "./../../assets/instagram.png";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B5B6B] text-white pt-16 pb-10 px-4 max-w-[344px] mx-auto">
      {/* Newsletter */}
      <div className="-mt-21 mb-10">
        <div className="bg-white p-1 space-x-2 rounded-lg px-2 shadow-md flex overflow-hidden h-12">
          <input
            type="text"
            className="flex-1 w-full px-4 border-1 text-black border-none outline-none"
            placeholder="Subscribe to our newsletter"
          />
          <button className="bg-[#3CA2B0] rounded-lg text-white px-4 text-sm font-medium">
            Subscribe
          </button>
        </div>
      </div>

      {/* Links grid */}
      <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm">
        {/* Column 1 */}
        <div>
          <p className="font-semibold mb-1">Add Listing</p>
          <p className="text-gray-200">Sell your property</p>
          <p className="text-gray-200">Let your property</p>
        </div>

        {/* Column 2 */}
        <div>
          <p className="font-semibold mb-1">Rent a property</p>
          <p className="font-semibold">Buy a property</p>
        </div>

        <div>
          <p className="font-semibold mb-1">About us</p>
        </div>

        <div>
          <p className="font-semibold mb-1">Privacy policy</p>
        </div>

        <div>
          <p className="font-semibold mb-1">Contact us</p>
        </div>

        <div>
          <p className="font-semibold mb-1">Terms of use</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/40 my-6"></div>

      {/* Social Icons */}
      <div className="flex justify-end space-x-6 mb-4">
        <img src={facebook} alt="" />
        <img src={linkedin} alt="" />
        <img src={youtube} alt="" className="w-[25px]" />
        <img src={instagram} alt="" />
      </div>

      {/* Copyright */}
      <p className="text-right text-[12px] text-gray-200">
        © 2024 Findpropty. All rights reserved.
      </p>
    </footer>
  );
}
