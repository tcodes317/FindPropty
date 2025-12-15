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
import { PieChart, Pie, Cell } from "recharts";
import Footer from "./../components/Footer/Footer";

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

export default function Property() {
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

      <div className="px-3 relative">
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
        <div className="flex items-center mt-5 mb-5 justify-between px-4">
          <div className="border-1 space-x-2 p-2 px-3 rounded-full">
            <i className="fa fa-angle-left"></i>
            <span>New Homes</span>
          </div>
          <div>
            <i className="fa fa-heart"></i>
          </div>
        </div>
        <div className="px-5 space-y-2">
          <h1 className="font-bold text-xl">$2,250</h1>
          <p className="font-bold text-[#1381A0]">
            5 bed detached house for sale
          </p>
          <p>Manchester City</p>
          <p className="mt-6">
            Explore the hottest property trends in the UK! From charming urban
            flat to serene countryside estates, our latest blog dives into the
            top-selling properties...
          </p>
          <div className="flex space-x-2 items-center">
            <img src={caal} alt="" />
            <span>Listed 2 days ago</span>
          </div>
          <div className="flex items-center bg-black p-4 space-x-4 text-white my-4">
            <div className="flex items-center space-x-1">
              <img src={bed} alt="" className="w-[20px]" /> <span>1 bed</span>
            </div>
            <div className="flex items-center space-x-1">
              <img src={bath} className="w-[20px]" alt="" /> <span>1 bath</span>
            </div>
            <div className="flex items-center space-x-1">
              <img src={chair} alt="" className="w-[20px]" />{" "}
              <span>1 chair</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="space-x-4 bg-[#C5F1FD] p-4 rounded-lg px-5">
              <i className="fa fa-phone"></i>
              <span>Call</span>
            </div>
            <div className="space-x-2 bg-[#C5F1FD] p-4 rounded-lg px-5">
              <i className="fa fa-envelope"></i>
              <span>Email</span>
            </div>
          </div>
        </div>
        <div className="relative w-full max-w-3xl mt-12">
          <div className="flex overflow-hidden">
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

        <div className="mt-12 px-5">
          <h1 className="text-2xl font-bold">Schedule Viewings</h1>
          <p>Book an available time to check out the property</p>

          <div className="flex flex-col items-center justify-center">
            <div className="mt-12 space-x-2 bg-black/20 p-1 rounded-full flex items-center justify-center">
              <i
                className="fa fa-angle-left cursor-pointer"
                // onClick={handleLeftClick}
              ></i>
              <span className="mx-4">Date</span>
              <i
                className="fa fa-angle-right cursor-pointer"
                // onClick={handleRightClick}
              ></i>
            </div>

            <div>
              <div className="w-full bg-white mt-4 items-center justify-center flex-col space-y-4 flex p-4">
                <div className="relative flex items-center justify-center gap-4 w-[90%] max-w-[600px]">
                  <button
                    onClick={prev}
                    className="w-[50px] h-[50px] bg-white z-10 absolute -left-10 border-1 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <div className="flex gap-4 overflow-hidden">
                    {[0, 1].map((offset) => {
                      const itemIndex = (current + offset) % immg.length;
                      return (
                        <div
                          key={itemIndex}
                          className="relative w-[140px] h-[140px] rounded-3xl overflow-hidden border border-gray-200"
                        >
                          <img
                            src="./../assets/fittings.png"
                            className="w-full h-full object-cover border-1"
                          />

                          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-2xl flex items-center gap-2 shadow">
                            <span className="w-3 h-3 bg-teal-500 rounded-full"></span>
                            <span className="text-sm font-medium">
                              For sale
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={next}
                    className="w-[50px] h-[50px] absolute -right-10 border-1 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition"
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>
              </div>

              <div className="mt-12 flex flex-col">
                <input
                  type="text"
                  placeholder="Select time"
                  className="border-1 p-3 rounded-xl"
                />
                <button className="border-1 w-full bg-[#1381A0] p-3 mt-4 text-white rounded-xl">
                  <span>Continue</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h1 className="text-xl mb-6 font-bold">Map</h1>

            <div>
              <img src={map} alt="" />
            </div>
          </div>
          <div className="mt-12">
            <h1 className="font-bold text-xl">Mortgage Calculator</h1>
            <div className="flex items-center overflow-hidden space-x-4 mt-4">
              <div className="flex items-center space-x-3">
                <div className="w-[10px] rounded-full h-[10px] bg-[#01B8C6]"></div>
                <span className="text-xs whitespace-nowrap">
                  Principle & Interest
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-[10px] rounded-full h-[10px] bg-[#E8AE00]"></div>
                <span className="text-xs whitespace-nowrap">
                  Mortgage insurance
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-[10px] rounded-full h-[10px] bg-[#43A048]"></div>
                <span className="text-xs whitespace-nowrap">HOA fees</span>
              </div>
            </div>
            <div className="w-full flex flex-col items-start py-6">
              <div className="relative rotate-[280deg] mx-auto">
                <PieChart width={260} height={260}>
                  <Pie
                    data={data}
                    cx={130}
                    cy={130}
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>

                <div className="absolute rotate-[80deg] right-1 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="text-xl font-semibold">$4,250/m</p>
                  <p className="text-xs text-gray-500">
                    40-year fixed loan at 6%
                  </p>
                </div>
              </div>
              <div className="w-full">
                <table className="space-y-4">
                  <tr className="flex items-center space-x-2">
                    <div className="w-[10px] h-[10px] bg-[#01B8C6] rounded-full"></div>
                    <td>Principle & Interest</td>
                    <td>$4,000</td>
                    <td>77%</td>
                  </tr>

                  <tr className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-[10px] h-[10px] bg-[#E8AE00] rounded-full"></div>
                      <td>Mortgage Insurance</td>
                    </div>
                    <td>$700</td>
                    <td>14%</td>
                  </tr>

                  <tr className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-[10px] h-[10px] bg-[#388E3D] rounded-full"></div>
                      <td>HOA fees</td>
                    </div>
                    <td>$700</td>
                    <td>14%</td>
                  </tr>
                </table>

                <div className="mt-18 space-y-4">
                  <h1 className="text-2xl font-bold">$370,000 due at close</h1>
                  <p>20% down payment, 4% closing cost</p>

                  <div className="flex items-center space-x-4 mt-8">
                    <button className="p-4 rounded-lg bg-[#1381A0]">
                      Get pre-approved
                    </button>
                    <button className="p-4 bg-white border-[#1381A0] border-1 rounded-lg">
                      Get help
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h1 className="text-2xl px-4 mb-8 font-bold">Similar Properties</h1>
        <div className="mb-24">
          <Carousel />
        </div>
      </div>
      <div className="mt-24">
        <Footer />
      </div>
    </div>
  );
}
