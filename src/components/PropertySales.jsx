import { Menu, Search, SlidersHorizontal } from "lucide-react";
import logo from "./../assets/logo.png";
import Header from "./Header/Header";
import filter from "./../assets/filter.png";
import Carousel from "./../components/Carousel/Carousel";
import Footer from "./../components/Footer/Footer";
import CarouselGrid from "./Carousel/CarouselGrid";

function PropertySales() {
  return (
    <>
      <div className="w-full bg-white">
        <Header />

        <div className="bg-[#EFFFFF] w-full relative p-6 shadow-md">
          <h1 className="text-2xl min-[768px]:!text-4xl font-bold text-center mb-2">
            Properties for sale
          </h1>

          <p className="text-center text-gray-600 mb-4 min-[768px]:font-bold min-[768px]:mt-4 min-[768px]:mb-4">
            Search for the best houses for sale in your area.
          </p>
          <div className="relative top-7 flex items-center justify-center">
            <div className="absolute flex items-center space-x-2 bg-white -bottom-8 p-2">
              <div className="relative flex min-[768px]:space-x-2 items-center">
                <div className="space-x-3 absolute">
                  <button className="bg-[#C5F1FD] p-2 rounded-lg">
                    <span>For Sale</span>
                    <i className="fa fa-angle-down"></i>
                  </button>

                  <button className="p-2 space-x-2 rounded-lg border-[#C5F1FD] border-1">
                    <span>Price</span>
                    <i className="fa fa-angle-down"></i>
                  </button>

                  <button className="p-2 space-x-2 border-[#C5F1FD] rounded-lg border-1">
                    <span>Beds</span>
                    <i className="fa fa-angle-down"></i>
                  </button>

                  <button className="p-2 space-x-2 border-[#C5F1FD] rounded-lg border-1">
                    <span>Baths</span>
                    <i className="fa fa-angle-down"></i>
                  </button>

                  <button className="p-2 space-x-2 border-[#C5F1FD] rounded-lg border-1">
                    <span>More filters</span>
                    <i className="fa fa-angle-down"></i>
                  </button>
                </div>
                <div className="space-x-2 flex items-center">
                  <div className="flex items-center border-1 rounded-lg border-[#98E4F9]">
                    <i className="fa fa-angle-down px-3"></i>
                    <input
                      type="search"
                      placeholder="Enter City, Zip, Addresss"
                      className="p-3 border-none min-[768px]:!w-[545px] focus:outline-none w-full"
                    />
                    <img src={filter} alt="" className="px-2" />
                  </div>
                  <button className="bg-[#1381A0] rounded-lg p-3 hidde text-white">
                    <i className="fa fa-search"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-18 mb-16 min-[768px]:px-4">
          <h2 className="text-xl font-bold mt-6 mb-6 px-4">
            Featured Properties For Sale
          </h2>
          {/* <Carousel /> */}
          <CarouselGrid />
        </div>

        <div className="bg-[#EBFFFD] px-6 py-18 space-y-4">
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
export default PropertySales;
