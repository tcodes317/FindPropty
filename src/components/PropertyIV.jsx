import { useState } from "react";
import img from "./../assets/fittings.png";
import caal from "./../assets/calendar.png";
import bed from "./../assets/bed.png";
import chair from "./../assets/chair.png";
import bath from "./../assets/bath.png";
import Header from "./Header/Header";
import dot from "./../assets/dot.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import map from "./../assets/map.png";
import floorplan from "./../assets/floorplan.png";
import { PieChart, Pie, Cell } from "recharts";
import Footer from "./../components/Footer/Footer";
import { Link } from "react-router-dom";

import img1 from "./../assets/fittings.png";
import img2 from "./../assets/fittings.png";
import img3 from "./../assets/fittings.png";
import img4 from "./../assets/fittings.png";
import img5 from "./../assets/fittings.png";
import img6 from "./../assets/fittings.png";
import img7 from "./../assets/fittings.png";
import img8 from "./../assets/fittings.png";
import Carousel from "./Carousel/Carousel";

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

const immg = ["./../assets/fittings.png"];

const data = [
  { name: "Taxes", value: 25, color: "#D4A107" },
  { name: "Insurance", value: 15, color: "#4CAF50" },
  { name: "Mortgage", value: 60, color: "#00B6C7" },
];

export default function PropertyIV() {
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? immg.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrent((prev) => (prev === immg.length - 1 ? 0 : prev + 1));
  };

  const buttons = [
    "Description",
    "Floor Plans",
    "Schedule calculator",
    "Mortgage Calculator",
    "Agent profile",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleClick = (index) => {
    setCurrentIndex(index);
  };

  const MonthSwitcher = () => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const [currentMonthIndex, setCurrentMonthIndex] = useState(7);

    const handleLeftClick = () => {
      setCurrentMonthIndex((prevIndex) =>
        prevIndex === 0 ? 11 : prevIndex - 1
      );
    };

    const handleRightClick = () => {
      setCurrentMonthIndex((prevIndex) =>
        prevIndex === 11 ? 0 : prevIndex + 1
      );
    };
  };

  return (
    <div className="max-w-md mx-auto bg-white">
      <Header />

      <main>
        <div className="bg-[#004E64] relative text-white p-4 py-6 pt-10 h-[160px] space-y-3 rounded-2xl">
          <h1 className="text-2xl flex justify-center font-bold text-left">
            List your property
          </h1>
          <p className="text-center px-4">
            List your property with us today in 5 simple steps.
          </p>
        </div>

        <div className="flex flex-col items-center relative w-full left-0 justify-center absolute -top-6">
          <div className="bg-white flex justify-between p-2 w-[300px] rounded-md left-0 text-black">
            <div className="w-[35px] h-[35px] flex items-center z-10 justify-center rounded-lg text-white font-bold bg-[#1381A0]">
              <i className="fa fa-check"></i>
            </div>
            <div className="w-[35px] h-[35px] flex items-center z-10 text-white justify-center rounded-lg font-bold bg-[#1381A0] border-[#1381A0] border-1 text-black">
              <i className="fa fa-check"></i>
            </div>
            <div className="w-[35px] h-[35px] flex items-center z-10 text-white justify-center rounded-lg font-bold bg-[#1381A0] border-[#1381A0] border-1">
              <i className="fa fa-check"></i>
            </div>
            <div className="w-[35px] h-[35px] flex items-center z-10 text-white justify-center rounded-lg font-bold bg-[#1381A0] border-[#1381A0] border-1 text-black">
              <i className="fa fa-check"></i>
            </div>
            <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
              5
            </div>
            <div className="absolute w-[80%] top-6 border-1 left-7 border-[#004E64]"></div>
          </div>
        </div>
        <div className="px-3 relative mt-8">
          <h1 className="text-xl font-bold mb-4">Review your listing</h1>
          <img
            src={images[index]}
            className="w-full rounded-xl shadow-sm"
            alt="Preview"
          />

          <div className="text-right absolute bottom-2 bg-white p-1 rounded-full px-3 right-5 text-gray-600 text-sm mt-2">
            <i className="fa fa-camera"></i> {index + 1}/8
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto mt-6 px-4 pb-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`min-w-[110px] rounded-lg overflow-hidden border-2 transition 
              ${i === index ? "border-cyan-500" : "border-transparent"}`}
            >
              <img
                src={img}
                className="w-full h-[70px] object-cover"
                alt={`thumb-${i}`}
              />
            </button>
          ))}
        </div>

        <div>
          <div className="px-5 mt-8 space-y-2">
            <h1 className="font-bold text-xl">$2,250</h1>
            <p className="font-bold text-[#1381A0]">
              5 bed detached house for sale
            </p>
            <p>Manchester City</p>
            <p className="mt-6">Ground floor flat</p>
            <div className="flex items-center bg-black rounded-lg p-4 space-x-4 text-white my-4">
              <div className="flex items-center space-x-1">
                <img src={bed} alt="" className="w-[20px]" /> <span>1 bed</span>
              </div>
              <div className="flex items-center space-x-1">
                <img src={bath} className="w-[20px]" alt="" />{" "}
                <span>1 bath</span>
              </div>
              <div className="flex items-center space-x-1">
                <img src={chair} alt="" className="w-[20px]" />{" "}
                <span>1 chair</span>
              </div>
            </div>
          </div>
          <div className="relative w-full max-w-3xl mt-12">
            <div className="flex pl-3 overflow-hidden">
              <div
                className="flex space-x-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                style={{ scrollSnapType: "x mandatory" }}
              >
                {buttons.map((button, index) => (
                  <button
                    key={index}
                    className={`px-5 py-2 whitespace-nowrap rounded-full border-2 text-lg font-semibold transition-all ease-in-out duration-200 
                          ${
                            currentIndex === index
                              ? "bg-[#98E4F9] text-black border-none"
                              : "bg-transparent text-black border-[#98E4F9]"
                          }`}
                    onClick={() => handleClick(index)}
                  >
                    {button}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div
                className="w-full rounded-lg"
                style={{
                  scrollSnapType: "x mandatory",
                  scrollBehavior: "smooth",
                  display: "flex",
                  flexDirection: "row",
                  overflowX: "scroll",
                  gap: "10px",
                }}
              >
                {buttons.map((button, index) => (
                  <div
                    key={index}
                    className={`w-full flex-shrink-0 flex-col flex pl-4 text-left items-start justify-start pt-6 flex ${
                      currentIndex === index ? "bg-white" : "bg-white"
                    }`}
                  >
                    <div>
                      <h3 className="text-2xl font-bold">{button}</h3>
                      <p className="mt-2">{`Welcome to this beautifully updated home offering a seamless flow and mordern design. Situated in a desireable neighborhood.`}</p>
                    </div>
                    <div className="mt-6 space-y-4">
                      <h3 className="font-bold text-2xl">Property Features</h3>
                      <h3 className="font-bold text-xl text-[#098895]">
                        Exterior and Lot Features
                      </h3>
                      <div className="space-y-12">
                        <ul>
                          <li className="flex border-b-1 py-4 items-center space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Two Double Bedrooms</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Two Bedrooms</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Porter</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>High Ceilings</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>EPC Rating C</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Kitchen</span>
                          </li>
                        </ul>

                        <ul>
                          <li className="flex border-b-1 py-4 items-center space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Two Double Bedrooms</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Two Bedrooms</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Porter</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>High Ceilings</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>EPC Rating C</span>
                          </li>

                          <li className="flex items-center border-b-1 py-4 space-x-2">
                            <div className="w-[10px] h-[10px] bg-[#098895] rounded-full"></div>
                            <span>Kitchen</span>
                          </li>
                        </ul>
                        <button className="p-4 bg-[#EBFFFD] px-5 rounded-lg">
                          <i className="fa fa-angle-down"></i>
                          <span>See more</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-62 px-5">
            <div className="mt-12">
              <div className="flex items-center justify-between">
                <h1 className="text-xl mb-6 font-bold">Floor Plan</h1>
                <button className="border-1 p-1 px-2 rounded-lg bg-[#1381A0] border-white text-white relative -top-3">
                  <i className="fa fa-edit"></i>
                  <span>Edit</span>
                </button>
              </div>
              <div>
                <img src={floorplan} alt="" />
              </div>
            </div>

            <div className="mt-12">
              <h1 className="text-xl mb-6 font-bold">Map</h1>

              <div>
                <img src={map} alt="" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h1 className="text-xl px-4 mb-3 font-bold">
            Energy Performance Certificate
          </h1>
          <p className="pl-4">
            Sorry we do not have the Energy performance Certificate image for
            this property.
          </p>
        </div>

        <div className="mt-12">
          <h1 className="text-xl px-4 mb-3 font-bold">
            Gas Performance Certificate
          </h1>
          <p className="pl-4">
            Sorry we do not have the Gas Certificate image for this property.
          </p>
        </div>
        <div className="flex items-center justify-start space-x-3 mt-12 px-4">
          <Link
            to="/"
            className="w-[40px] flex items-center justify-center rounded-lg bg-[#1381A0] text-white h-[40px] border-1"
          >
            <i className="fa fa-angle-left"></i>
          </Link>

          <Link
            to="/"
            className="w-full h-[40px] bg-[#1381A0] rounded-lg flex items-center justify-center text-white"
          >
            <span>Continue</span>
            <i className="fa fa-angle-right"></i>
          </Link>
        </div>
      </main>
      <div className="mt-24">
        <Footer />
      </div>
    </div>
  );
}
