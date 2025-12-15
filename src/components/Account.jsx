import Header from "./Header/Header";
import { useState, useRef } from "react";
import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";
import bed from "./../assets/bed.png";
import bath from "./../assets/bath.png";
import chair from "./../assets/chair.png";
import Oxford from "./../assets/oxford.png";
import Footer from "./Footer/Footer";
import AccountHeader from "./Header/AccountHeader";
import SliderDrop from "./SliderDrop";

const properties = [
  {
    id: 1,
    title: "Oxford Circus Station, London",
    price: "$4,250",
    status: "In progress",
    beds: 3,
    baths: 2,
    chairs: 2,
    views: 2,
    image: Oxford,
  },
  {
    id: 2,
    title: "Oxford Circus Station, London",
    price: "$4,250",
    status: "In progress",
    beds: 3,
    baths: 2,
    chairs: 2,
    views: 2,
    image: Oxford,
  },
];

function Account() {
  const tabs = [
    "Dashboard",
    "Profile",
    "Settings",
    "Affiliate",
    "Billing",
    "Security",
    "Notifications",
  ];
  const [active, setActive] = useState("Dashboard");
  return (
    <>
      <div className="relative">
        <Header />
        <main className="mb-28">
          <AccountHeader />

          {/** Slider Drop */}

          <div className="w-full relative overflow-x-auto">
            <div className="flex gap-3 min-w-max px-2 py-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActive(tab)}
                  className={`whitespace-nowrap rounded-full border px-6 py-2 text-sm font-medium transition
                        ${
                          active === tab
                            ? "bg-[#1381A0] text-white border-teal-600"
                            : "bg-white text-teal-600 border-teal-600 hover:bg-teal-50"
                        }
                      `}
                >
                  {tab}
                </button>
              ))}
            </div>
            <nav className="border-1 absolute z-40 bg-white hidden space-y-4 p-4 mx-4">
              <a className="flex items-center p-3 rounded-xl bg-[#98E4F9] space-x-2">
                <img src={built} alt="" />
                <span>My Properties</span>
              </a>

              <a className="flex items-center space-x-2">
                <img src={meg} alt="" />
                <span>Messages (2)</span>
              </a>

              <a className="flex items-center space-x-2">
                <img src={save} alt="" />
                <span>Saved Properties</span>
              </a>
            </nav>
          </div>

          {/** Slider Drop */}

          <div className="px-4 hidden mt-8">
            <div className="flex items-center justify-between">
              <h1 className="font-bold text-xl">Save Properties</h1>
              <p className="text-[#1381A0]">2 properties</p>
            </div>
            <div className="flex mt-4 mb-4 space-x-6 items-center">
              <button className="space-x-2 border-b-1">
                <i className="fa fa-gift"></i>
                <span>For Sale</span>
              </button>

              <button className="space-x-2">
                <i className="fa fa-home"></i>
                <span>For Rent</span>
              </button>
            </div>
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {properties.map((property) => (
                  <div
                    key={property.id}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden"
                  >
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-52 object-cover"
                    />

                    <div className="p-4 space-y-2">
                      <h3 className="text-lg font-semibold">
                        {property.title}
                      </h3>

                      <p className="text-[#135966] font-medium">
                        Property Status
                      </p>

                      <p className="text-sm">
                        <span className="font-semibold">Price:</span>{" "}
                        {property.price}
                      </p>

                      <p className="text-sm">
                        <span className="font-semibold">Listing Status:</span>{" "}
                        {property.status}
                      </p>
                    </div>

                    <div className="flex justify-between items-center space-x-2 px-4 py-3 bg-black text-white text-sm text-gray-700">
                      <span className="flex items-center space-x-2">
                        <img src={bed} alt="" className="w-[20px]" />
                        <span className="text-xs whitespace-nowrap">
                          {property.beds} beds
                        </span>
                      </span>
                      <span className="flex items-center whitespace-nowrap space-x-2">
                        <img src={bath} alt="" className="w-[20px]" />
                        <span className="text-xs whitespace-nowrap">
                          {property.baths} baths
                        </span>
                      </span>
                      <span className="flex whitespace-nowrap space-x-2 items-center">
                        <img src={chair} alt="" className="w-[20px]" />
                        <span className="text-xs whitespace-nowrap">
                          {property.chairs} chairs
                        </span>
                      </span>
                      <span className="space-x-2 flex items-center">
                        <i className="fa fa-eye"></i>
                        <span className="text-xs whitespace-nowrap">
                          {property.views} views
                        </span>
                      </span>
                    </div>

                    <div className="p-4">
                      <button className="w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 font-semibold py-2 rounded-lg hover:bg-blue-50 transition">
                        <i className=""></i>
                        <span>Manage property</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="px-4 hidden mt-8">
            <div className="flex items-center justify-between">
              <h1 className="font-bold text-xl">Messages</h1>
              <p className="text-[#1381A0]">2 unread messages</p>
            </div>
            <div className="flex mt-4 mb-4 space-x-6 items-start">
              <button className="space-x-2 border-b-1 pb-2">
                <i className="fa fa-gift"></i>
                <span>Messages</span>
              </button>

              <button className="space-x-2">
                <i className="fa fa-home"></i>
                <span>For Rent</span>
              </button>
            </div>
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {properties.map((property) => (
                  <div
                    key={property.id}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden"
                  >
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-52 object-cover"
                    />

                    <div className="p-4 space-y-2">
                      <h3 className="text-lg font-semibold">
                        {property.title}
                      </h3>

                      <p className="text-[#135966] font-medium">
                        Property Status
                      </p>

                      <p className="text-sm">
                        <span className="font-semibold">Price:</span>{" "}
                        {property.price}
                      </p>

                      <p className="text-sm">
                        <span className="font-semibold">Listing Status:</span>{" "}
                        {property.status}
                      </p>
                    </div>

                    <div className="flex justify-between space-x-3 items-center px-4 py-3 bg-black rounded-lg mx-4 text-white text-sm text-gray-700">
                      <span className="flex items-center">
                        <img src={bed} alt="" className="w-[20px]" />
                        <span className="text-xs whitespace-nowrap">
                          {property.beds} beds
                        </span>
                      </span>
                      <span className="flex items-center whitespace-nowrap space-x-2">
                        <img src={bath} alt="" className="w-[20px]" />
                        <span className="text-xs whitespace-nowrap">
                          {property.baths} baths
                        </span>
                      </span>
                      <span className="flex whitespace-nowrap space-x-2 items-center">
                        <img src={chair} alt="" className="w-[20px]" />
                        <span className="text-xs whitespace-nowrap">
                          {property.chairs} chairs
                        </span>
                      </span>
                      <span className="space-x-2 flex items-center">
                        <i className="fa fa-eye"></i>
                        <span className="text-xs whitespace-nowrap">
                          {property.views} views
                        </span>
                      </span>
                    </div>

                    <div className="p-4">
                      <button className="w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 font-semibold py-2 rounded-lg hover:bg-blue-50 transition">
                        <i className=""></i>
                        <span>Manage property</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative px-3 mt-8">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold">Messages</h1>
              <p>2 unread messages</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
export default Account;
