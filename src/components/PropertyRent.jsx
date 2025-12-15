import { Menu, Search, SlidersHorizontal } from "lucide-react";
import logo from "./../assets/logo.png";
import Header from "./Header/Header";
import filter from "./../assets/filter.png";
import Carousel from "./../components/Carousel/Carousel";
import Footer from "./../components/Footer/Footer";

function PropertyRent() {
  return (
    <>
      <div className="w-full max-w-[344px] mx-auto bg-white">
        <Header />

        <div className="bg-[#EFFFFF] relative p-6 shadow-md">
          <h1 className="text-2xl font-bold text-center mb-2">
            Properties for rent
          </h1>

          <p className="text-center text-gray-600 mb-6">
            Search for the best houses for rent in your area.
          </p>
          <div className="absolute flex items-center space-x-2 bg-white left-1 -bottom-8 p-2 px-">
            <div className="flex items-center border-1 rounded-lg border-[#98E4F9]">
              <i className="fa fa-angle-down px-3"></i>
              <input
                type="search"
                placeholder="Oxford Circus Station ..."
                className="p-3 border-none focus:outline-none w-full"
              />
              <img src={filter} alt="" className="px-2" />
            </div>
            <button className="bg-[#1381A0] rounded-lg p-3 hidde text-white">
              <i className="fa fa-search"></i>
            </button>
          </div>
        </div>

        <div className="mt-18 mb-16">
          <h2 className="font-bold px-3 mb-6 text-xl">
            Properties for sale in Oxford Circus Station, London
          </h2>
          <Carousel />
        </div>

        <div className="bg-[#EBFFFD] px-4 py-10 space-y-4">
          <h1 className="font-bold text-xl">Sign in to enjoy much more</h1>
          <p>
            Tired of endless tabs cluttering your browser while you search for
            your ideal property? We've got the solution for you! Say farewell to
            the tab chaos and hello to organization with our cutting-edge
            platform.
          </p>
          <button className="bg-[#01B8C6] rounded-lg p-3 px-4">
            <i className="fa fa-plus"></i>
            <span>Sign In</span>
          </button>
        </div>

        <div className="mt-28">
          <Footer />
        </div>
      </div>
    </>
  );
}
export default PropertyRent;
