import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import { Link } from "react-router-dom";
import { useState } from "react";
import img from "./../assets/terrace.png";
import imgi from "./../assets/house.png";
import AccountHeader from "./Header/AccountHeader";

function ListProperty() {
  const properties = [
    {
      title: "Bungalow",
      image: imgi,
    },
    {
      title: "Terraced House",
      image: img,
    },
    {
      title: "Park House",
      image: img,
    },
  ];

  const [active, setActive] = useState(0);
  return (
    <>
      <div className="relative flex w-full items-center justify-between h-[100vh] flex-col">
        <div className="w-full">
          <Header />
        </div>
        <main className="mb-24">
          <AccountHeader />

          <div className="flex flex-col items-center relative w-full left-0 justify-center absolute -top-4">
            <div className="bg-white flex justify-between p-2 w-[300px] rounded-md left-0 text-black">
              <div className="w-[35px] h-[35px] flex items-center z-10 justify-center rounded-lg text-white font-bold bg-[#1381A0]">
                <i className="fa fa-check"></i>
              </div>
              <div className="w-[35px] text-white h-[35px] flex items-center z-10 justify-center  bg-[#1381A0] rounded-lg font-bold border-[#1381A0] border-1 text-black">
                2
              </div>
              <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
                3
              </div>
              <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
                4
              </div>
              <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
                5
              </div>
              <div className="absolute w-[80%] top-6 border-1 left-7 border-[#004E64]"></div>
            </div>
          </div>
          <div className="px-4 mt-12 space-y-2">
            <h1 className="font-bold text-lg w-[250px]">
              Select your type of property
            </h1>
            <p>
              Add the basic information about your property here. The more
              accurate you are, the greater your chance of renting
            </p>
          </div>
          <div className="mt-5 overflow-x-auto ml-4">
            <div className="flex gap-3">
              {properties.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActive(index)}
                  className="flex-shrink-0 focus:outline-none"
                >
                  <div
                    className={` rounded-2xl p-1 transition-all duration-300 ${
                      active === index
                        ? "border-2 border-black"
                        : "border border-gray-200"
                    }`}
                  >
                    <div className="w-full h-[80px] rounded-xl overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <p
                    className={`mt-2 text-center text-xs ${
                      active === index
                        ? "text-gray-900 font-medium"
                        : "text-gray-500"
                    }`}
                  >
                    {item.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
          <div className="px-4 mt-12">
            <h1 className="font-bold text-lg w-[250px]">Key features</h1>
            <p className="my-4">
              This is your chance to highlight your property's key features. If
              you have selected the property details option above we will put
              this together for you.
            </p>
            <form action="" method="POST">
              <div className="mt-5 space-y-5">
                <input
                  type="text"
                  placeholder="Select parking"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />
                <input
                  type="text"
                  placeholder="Select heating"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />

                <input
                  type="text"
                  placeholder="Select outside space"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />
                <button className="border-1 text-left space-x-3 border-[#C5F1FD] w-full p-3 rounded-lg">
                  <i className="fa fa-plus"></i>
                  <span>Add more features</span>
                </button>
              </div>
            </form>
          </div>
          <div className="px-4 mt-10 space-y-5">
            <h1 className="text-xl font-bold">Add photos of your property</h1>
            <p>
              Photos can bring your property to life in a way that text adverts
              can't. You can upload your own now or later. If you have selected
              the property details option above we will arrange professional
              photography to make your property stand out.
            </p>
            <button className="p-3 bg-[#F5FDFF] rounded-lg space-x-2 border-1 border-[#C5F1FD] w-full text-left">
              <i className="fa fa-plus"></i>
              <span>Add photos of your property</span>
            </button>
            <p className="text-sm">Add at least one photo of your property</p>
          </div>
          <div className="px-4 mt-12 space-y-3">
            <h1 className="text-xl font-bold">Add floor plan</h1>
            <p>Add floor plan for your property</p>
          </div>
          <Link
            to="/"
            className="p-4 text-center rounded-xl font-semibold bg-[#1381A0] mx-4 mt-5 block text-white"
          >
            <span>Continue</span>
            <i className="fa fa-angle-right"></i>
          </Link>
          <div className="px-4 mt-12 space-y-3">
            <h1 className="font-bold text-xl">Add category</h1>
            <button className="border-1 border-[#C5F1FD] bg-[#F5FDFF] p-3 rounded-lg text-left space-x-2 w-full bg-[]">
              <i className="fa fa-plus"></i>
              <span>Add category</span>
            </button>
            <div className="mt-8 space-y-4">
              <h1 className="text-xl font-bold">Describe your property</h1>

              <p>
                This is your chance to highlight your property's key features.
                If you have selected the property details option above we will
                put this together for you.
              </p>
              <textarea
                className="w-full border-1 border-[#C5F1FD] rounded-lg p-3 h-[300px]"
                placeholder="E.g. Well presented semi detached family home with secluded garden..."
              ></textarea>
            </div>
            <div className="flex items-center space-x-4">
              <button className="border-1 text-white bg-[#1381A0] p-3 rounded-lg">
                <i className="fa fa-angle-left"></i>
              </button>
              <button className="bg-[#1381A0] text-white border-1 p-3 rounded-lg w-full">
                <span>Continue</span>
                <i className="fa fa-angle-right"></i>
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
export default ListProperty;
