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
import AccountHeader from "./Header/AccountHeader";

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

const immg = ["./../assets/fittings.png"];

const data = [
  { name: "Taxes", value: 25, color: "#D4A107" },
  { name: "Insurance", value: 15, color: "#4CAF50" },
  { name: "Mortgage", value: 60, color: "#00B6C7" },
];

export default function PropertyII() {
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
        <AccountHeader />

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
          <div className="flex items-center space-x-2">
            <i className="fa fa-angle-left relative bottom-1"></i>
            <h1 className="text-xl font-bold mb-4">
              Payment and Subscriptions
            </h1>
          </div>
        </div>
        <div className="relative space-y-8 shadow-lg mx-3 py-4 rounded-lg">
          <div className="bg-[#F5FDFF] rounded-lg p-4 w-[280px] mx-auto">
            <div className="flex items-center mb-4 justify-between">
              <div className="font-semibold text-2xl">Light</div>
              <p className="font-bold bg-white p-1">Save $40</p>
            </div>
            <ul className="mt-5">
              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Upload Video with HD Resolution</span>
              </li>

              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Attachment & Post Scheduling</span>
              </li>

              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Set your rates</span>
              </li>

              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Exclusive Deals</span>
              </li>
              <p className="flex items-center text-xl font-bold mt-8">
                <i className="fa fa-gbp"></i>
                <span className="flex items-center">
                  <p className="text-2xl">405</p>
                  <p className="font-normal">/month</p>
                </span>
              </p>
            </ul>
            <div className="flex items-center justify-center">
              <button className="mx-auto p-4 px-6 font-bold bg-[#1381A0]/50 text-white mt-5 rounded-2xl">
                <span>Select Package</span>
              </button>
            </div>
          </div>

          <div className="bg-[#fff] border-1 rounded-lg p-4 w-[280px] mx-auto">
            <div className="flex items-center mb-4 justify-between">
              <div className="font-semibold text-2xl">Premium</div>
              <p className="font-bold bg-white p-1">Save $40</p>
            </div>
            <ul className="mt-5">
              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Upload Video with HD Resolution</span>
              </li>

              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Attachment & Post Scheduling</span>
              </li>

              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Set your rates</span>
              </li>

              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Exclusive Deals</span>
              </li>

              <li className="space-x-3 flex items-start">
                <i className="fa fa-check relative top-1"></i>
                <span>Advanced Statistics</span>
              </li>
              <p className="flex items-center text-xl font-bold mt-8">
                <i className="fa fa-gbp"></i>
                <span className="flex items-center">
                  <p className="text-2xl">605</p>
                  <p className="font-normal">/month</p>
                </span>
              </p>
            </ul>
            <div className="flex items-center justify-center">
              <button className="mx-auto p-4 px-6 w-[150px] font-bold bg-[#1381A0] text-white mt-5 rounded-2xl">
                <span>Choose</span>
              </button>
            </div>
          </div>
          <div className="relative mx-5">
            <table className="w-full">
              <tr className="flex p-4 !px-0 items-center border-b-1 justify-between w-full">
                <td className="font-bold">Package cost</td>
                <td>
                  <i className="fa fa-gbp"></i>
                  <span className="font-bold">200</span>
                </td>
              </tr>
              <tr className="flex p-4 !px-0 items-center border-b-1 justify-between w-full">
                <td className="font-bold">Add-ons cost</td>
                <td>
                  <i className="fa fa-gbp"></i>
                  <span className="font-bold">10</span>
                </td>
              </tr>

              <tr className="flex p-4 !px-0 items-center border-b-1 justify-between w-full">
                <td className="font-bold">Subscriptions cost</td>
                <td>
                  <i className="fa fa-gbp"></i>
                  <span className="font-bold">195</span>
                </td>
              </tr>

              <tr className="flex p-4 !px-0 items-center border-b-1 justify-between w-full">
                <td className="font-bold">Total cost</td>
                <td>
                  <i className="fa fa-gbp"></i>
                  <span className="font-bold">405</span>
                </td>
              </tr>
            </table>
          </div>
          <div className="flex items-center justify-start space-x-3 mt-12 px-4">
            <Link
              to="/"
              className="w-full h-[40px] bg-[#1381A0] rounded-lg p-7 flex items-center justify-center space-x-2 text-white"
            >
              <span>Continue</span>
              <i className="fa fa-angle-right relative top-0"></i>
            </Link>
          </div>
        </div>
      </main>
      <div className="mt-24">
        <Footer />
      </div>
    </div>
  );
}
