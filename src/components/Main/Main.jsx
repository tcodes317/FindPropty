import { useState, useRef } from "react";
import {
  ChevronDown,
  Hand,
  Users,
  MessageCircle,
  ClipboardCheck,
  Headset,
  ArrowRight,
} from "lucide-react";
import {
  Bed,
  Bath,
  Armchair,
  Eye,
  ChevronLeft,
  ChevronRight,
  Heart,
} from "lucide-react";
import g from "./../../assets/back_.png";
import fit from "./../../assets/fittings.png";
import avt from "./../../assets/avatar.png";
import df from "./../../assets/df.png";
import fd from "./../../assets/Middlemen.png";
import mg from "./../../assets/meg.png";
import vf from "./../../assets/vf.png";
import po from "./../../assets/po.png";
import hh from "./../../assets/home-activity.png";
import hhh from "./../../assets/store.png";
import "./../../stylesheet/file.css";

const properties = Array(8).fill({
  price: "$2,250",
  title: "Bungalow for rent",
  location: "Bariga, Lagos State",
  views: 200,
  image: fit,
});

export default function Main() {
  const [location, setLocation] = useState("");

  const sliderRef = useRef(null);
  const sliderRefTwo = useRef(null);

  let screenWidth;

  if (window.innerWidth <= 344) {
    screenWidth = 340;
  } else if (window.innerWidth <= 412) {
    screenWidth = 340;
  } else if (window.innerWidth <= 768) {
    screenWidth = 648;
  } else if (window.innerWidth <= 820) {
    screenWidth = 335;
  } else if (window.innerWidth <= 1024) {
    screenWidth = 333;
  } else if (window.innerWidth <= 1366) {
    screenWidth = 333;
  }

  const left = () => {
    alert("Left");

    sliderRefTwo.current.scrollBy({
      left: -screenWidth,
      behavior: "smooth",
    });
  };

  const right = () => {
    alert("Right");

    if (!sliderRefTwo.current) return;

    sliderRefTwo.current.scrollBy({
      left: screenWidth,
      behavior: "smooth",
    });
  };

  const scrollLefT = () => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: -screenWidth,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: screenWidth,
      behavior: "smooth",
    });
  };

  const reviews = new Array(6).fill(0).map((_, i) => ({
    id: i + 1,
    name: "Guy Hawkins (Landlord)",
    date: "Jun 21, 2021",
    text: "Our property sale was professionally handled...",
    avatar: avt,
    rating: 5,
  }));

  return (
    <>
      <div className="w-full bg-white">
        <div className="relative w-full">
          <img src={g} className="w-full h-[300px] object-cover" />

          <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

          <div className="absolute md:text-center md:w-full top-1/2 -translate-y-1/2 px-6 text-white">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Find the right Property <br /> for your need
            </h1>
            <p className="mt-3 text-sm opacity-90 md:w-full">
              Buy, sell and rent your real estate <br className="md:hidden" />{" "}
              property with zero hassle
            </p>
          </div>
        </div>

        <div className="w-full md:w-[480px] min-[820px]:!w-[500px] md:mx-auto px-4 -mt-10 relative z-10">
          <div className="bg-white shadow-xl relative rounded-2xl flex items-center p-2 gap-2">
            <div className="flex border-1 md:border-1 absolute top-12 bg-white flex-col p-4 space-y-2 mt-2 rounded-lg items-center px-3 hidden md:p-0 md:flex md:relative md:items-center md:space-x-2 md:top-0 md:border-none md:flex-row">
              <div className="p-2 flex items-center space-x-2 whitespace-nowrap bg-[#C5F1FD] rounded-lg w-full md:!w-auto">
                <img src={hh} alt="" />
                <span>For Sale</span>
              </div>
              <div className="p-2 flex items-center rounded-lg space-x-2 whitespace-nowrap border-1 border-[#C5F1FD]">
                <img src={hhh} alt="" />
                <span>For Rent</span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-1 border border-[#98E4F9] rounded-xl px-3 py-2">
              <ChevronDown size={20} className="text-gray-500" />
              <input
                type="text"
                placeholder="Enter City, Zip, Address"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full outline-none text-gray-700"
              />
            </div>

            <button className="bg-[#1381A0] text-white px-6 py-3 rounded-xl font-semibold">
              Search
            </button>
          </div>
        </div>
        <div className="min-[1024px]:relative min-[1024px]:top-14 min-[1024px]:!mb-28">
          <h2 className="text-xl md:pl-12 font-bold mt-6 mb-6 px-4 min-[820px]:ml-0">
            Featured Properties For Sale
          </h2>

          <div className="relative w-full md:w-[660px] min-[820px]:mb-14 md:mx-auto min-[820px]:!mx-0 min-[820px]:!px-5 min-[820px]:!w-[100%]">
            <div
              ref={sliderRef}
              className="w-[344px] mx-auto
            flex 
            gap-4 
            overflow-x-auto 
            scroll-smooth 
            no-scrollbar 
            pb-4 
            px-3 md:w-full
          "
            >
              {properties.map((p, index) => (
                <div
                  key={index}
                  className="
                min-w-[323px] 
                max-w-[323px] 
                bg-white 
                rounded-xl 
                shadow 
                border md:min-w-[310px]
                overflow-hidden
              "
                >
                  <div className="relative w-full h-52">
                    <img src={p.image} className="w-full h-full object-cover" />
                    <div className="absolute flex space-x-2 items-center top-3 left-0 bg-white px-3 py-1 text-sm rounded-tr-full rounded-br-full">
                      <div className="w-[10px] h-[10px] bg-[#01B8C6] rounded-lg"></div>
                      <div>For rent</div>
                    </div>
                    <button className="absolute top-3 right-3 bg-white p-1 rounded-full shadow">
                      <Heart size={18} />
                    </button>
                  </div>

                  <div className="p-4">
                    <h3 className="text-2xl font-semibold">{p.price}</h3>
                    <p className="text-sky-600 font-medium text-sm">
                      {p.title}
                    </p>
                    <p className="text-gray-500 text-sm mb-3">{p.location}</p>

                    <div className="flex items-center gap-4 bg-black text-white px-4 py-2 rounded-lg text-sm mb-3">
                      <span className="flex items-center gap-1">
                        <Bed size={15} /> 1 bed
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath size={15} /> 1 bath
                      </span>
                      <span className="flex items-center gap-1">
                        <Armchair size={15} /> 1 chair
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                      <Eye size={15} />
                      {p.views} Views
                    </div>

                    <button className="bg-sky-100 w-full py-3 rounded-lg flex justify-center items-center gap-2 text-sm font-medium">
                      View Listing
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pr-4 pb-4">
              <button
                onClick={left}
                className="p-3 rounded-xl border-2 border-[#1381A0] shadow bg-white hover:bg-gray-50"
              >
                <ChevronLeft size={30} />
              </button>

              <button
                onClick={right}
                className="p-3 rounded-xl border-2 border-[#1381A0] shadow bg-white hover:bg-gray-50"
              >
                <ChevronRight size={30} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[344px] min-[1024px]:!mt-14 md:!mt-12 mb-18 mx-auto flex justify-center min-[820px]:!my-20 md:w-full">
        <div className="md:flex shadow-lg md:w-[670px] md:mx-auto p-4 mx-4 rounded-xl mt-12 md:!mt-0 gap-y-8 md:items-center min-[1280px]:!w-[1200px] min-[1280px]:!space-x-18 space-x-4 flex flex-wrap justify-center">
          <div className="md:text-center space-y-2">
            <h1 className="font-bold md:text-3xl text-xl text-[#098895]">
              13,000+
            </h1>
            <p className="text-sm md:text-lg">Properties Listed</p>
          </div>

          <div className="w-[2px] h-[80px] bg-[#098895]"></div>

          <div className="md:text-center space-y-2 md:space-y-2">
            <h1 className="font-bold md:text-3xl text-[#098895] text-xl">
              8,782+
            </h1>
            <p className="text-sm md:text-lg">Property Sales</p>
          </div>
          <div className="w-[2px] h-[80px] bg-[#098895] hidden md:!block"></div>

          <div className="md:text-center md:space-y-2 space-y-2">
            <h1 className="md:text-3xl text-xl font-bold text-[#098895]">
              5,014+
            </h1>
            <p className="text-sm md:text-lg">Property Rented</p>
          </div>
          <div className="w-[2px] h-[80px] bg-[#098895]"></div>
          <div className="md:text-center space-y-2 md:space-y-2">
            <h1 className="font-bold md:text-3xl text-xl text-[#098895]">
              95.7%
            </h1>
            <p className="text-sm md:text-lg">Satisfied Clients</p>
          </div>
        </div>
      </div>

      <div className="min-[1024px]:relative min-[1024px]:top-12">
        <h2 className="text-xl md:pl-12 font-bold mt-6 mb-6 px-4 min-[820px]:ml-0">
          Featured Properties For Sale
        </h2>

        <div className="relative w-full md:w-[660px] min-[820px]:mb-14 md:mx-auto min-[820px]:!mx-0 min-[820px]:!px-5 min-[820px]:!w-[100%]">
          <div
            ref={sliderRef}
            className="w-[344px] mx-auto
            flex 
            gap-4 
            overflow-x-auto 
            scroll-smooth 
            no-scrollbar 
            pb-4 
            px-3 md:w-full
          "
          >
            {properties.map((p, index) => (
              <div
                key={index}
                className="
                min-w-[323px] 
                max-w-[323px] 
                bg-white 
                rounded-xl 
                shadow 
                border md:min-w-[310px]
                overflow-hidden
              "
              >
                <div className="relative w-full h-52">
                  <img src={p.image} className="w-full h-full object-cover" />
                  <div className="absolute flex space-x-2 items-center top-3 left-0 bg-white px-3 py-1 text-sm rounded-tr-full rounded-br-full">
                    <div className="w-[10px] h-[10px] bg-[#01B8C6] rounded-lg"></div>
                    <div>For rent</div>
                  </div>
                  <button className="absolute top-3 right-3 bg-white p-1 rounded-full shadow">
                    <Heart size={18} />
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="text-2xl font-semibold">{p.price}</h3>
                  <p className="text-sky-600 font-medium text-sm">{p.title}</p>
                  <p className="text-gray-500 text-sm mb-3">{p.location}</p>

                  <div className="flex items-center gap-4 bg-black text-white px-4 py-2 rounded-lg text-sm mb-3">
                    <span className="flex items-center gap-1">
                      <Bed size={15} /> 1 bed
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath size={15} /> 1 bath
                    </span>
                    <span className="flex items-center gap-1">
                      <Armchair size={15} /> 1 chair
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <Eye size={15} />
                    {p.views} Views
                  </div>

                  <button className="bg-sky-100 w-full py-3 rounded-lg flex justify-center items-center gap-2 text-sm font-medium">
                    View Listing
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pr-4 pb-4">
            <button
              onClick={scrollLefT}
              className="p-3 rounded-xl border-2 border-[#1381A0] shadow bg-white hover:bg-gray-50"
            >
              <ChevronLeft size={30} />
            </button>

            <button
              onClick={scrollRight}
              className="p-3 rounded-xl border-2 border-[#1381A0] shadow bg-white hover:bg-gray-50"
            >
              <ChevronRight size={30} />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto bg-[#004E64] text-white px-4 py-6 mt-18 min-[1024px]:px-18 min-[1024px]:py-20">
        <h2 className="text-2xl font-bold mb-6">Why Choose Us</h2>
        <div className="md:grid md:grid-cols-3 md:gap-4 md:grid-rows-2">
          <div className="bg-[#146278] space-y-3 rounded-2xl p-5 mb-5">
            {/* <Hand size={42} class Name="text-teal-200 mb-3" /> */}
            <div className="border-1 flex items-center justify-center p-4 flex items-center bg-[#004E64] border-[#328096] w-[100px] flex items-center justify-center h-[100px] rounded-lg">
              <img src={df} alt="" className="" />
            </div>
            <h3 className="text-lg font-semibold mb-1">
              Zero Stress House Hunting
            </h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Say goodbye to tedious property searches. Our intuitive platform
              allows effortless filtering for hassle-free results.
            </p>
          </div>

          <div className="bg-[#146278] rounded-2xl p-5 mb-5 space-y-3">
            <div className="border-1 flex items-center justify-center p-4 flex items-center bg-[#004E64] border-[#328096] w-[100px] flex items-center justify-center h-[100px] rounded-lg">
              <img src={fd} alt="" className="" />
            </div>
            <h3 className="text-lg font-semibold mb-1">No Middlemen</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              We have eliminated intermediaries, granting you more control for
              faster, direct real estate interactions and decisions.
            </p>
          </div>

          <div className="bg-[#146278] space-y-3 rounded-2xl p-5 mb-5 md:row-span-2 md:flex md:items-start md:justify-center md:flex-col">
            <div className="border-1 flex items-center justify-center p-4 flex items-center bg-[#004E64] border-[#328096] w-[100px] flex items-center justify-center h-[100px] rounded-lg">
              <img src={mg} alt="" className="" />
            </div>
            <h3 className="text-lg font-semibold mb-1">Direct Communication</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              We enable you to have direct communication with landlords for
              questions, negotiations, and transparent experiences.
            </p>
          </div>

          <div className="bg-[#146278] space-y-3 rounded-2xl p-5 mb-5">
            <div className="border-1 flex items-center justify-center p-4 bg-[#004E64] border-[#328096] w-[100px] h-[100px] rounded-lg">
              <img src={vf} alt="" className="" />
            </div>
            <h3 className="text-lg font-semibold mb-1">Verified Listings</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Browse with confidence — Linked Bricks verifies all listings for
              your safety and quality assurance.
            </p>
          </div>

          <div className="bg-[#146278] space-y-3 rounded-2xl p-5 mb-5">
            <div className="border-1 flex items-center justify-center p-4 bg-[#004E64] border-[#328096] w-[100px] h-[100px] rounded-lg">
              <img src={po} alt="" className="" />
            </div>
            <h3 className="text-lg font-semibold mb-1">
              Dedicated Customer Support
            </h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Our dedicated customer support team is ready to assist you at
              every step of your property search journey.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full my-18 mx-auto bg-[#F1FAFF] min-[1024px]:py-12 p-4 font-sans">
        <div className="flex justify-between items-center mb-4">
          <div className="md:ml-18">
            <h2 className="text-[20px] font-semibold m-0">Customer Reviews</h2>
            <p className="text-gray-600">See what our client’s are saying</p>
          </div>

          <button className="w-11 md:!w-[180px] !text-black md:space-x-2 flex items-center whitespace-nowrap h-11 rounded-xl text-white bg-[#00B7D4] text-white flex justify-center items-center">
            <span className="hidden md:!block">See all reviews</span>
            <i className="fa fa-angle-right"></i>
          </button>
        </div>

        <div className="flex gap-3 md:mt-8 overflow-x-auto pb-3 hide-scrollbar">
          {reviews.map((review) => (
            <div
              id="er"
              key={review.id}
              className="min-w-[148px] min-[1024px]:min-w-[270px] md:!w-[200px] md:!space-x-6 bg-white rounded-xl p-3 shadow-md flex-shrink-0 min-[1366px]:!w-[900px]"
            >
              <div className="flex items-center gap-2">
                <img
                  src={review.avatar}
                  alt="avatar"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="text-[12px] font-semibold leading-tight">
                    {review.name}
                  </p>
                  <p className="text-[10px] text-gray-500">{review.date}</p>
                </div>
              </div>

              <p className="mt-3 text-[12px] text-gray-700">{review.text}</p>

              <div className="flex justify-between items-center mt-3">
                <div className="text-[14px] text-black">
                  {"★".repeat(review.rating)}
                </div>

                <button className="w-7 h-7 rotate-[320deg] rounded-full border border-[#00B7D4] text-[#00B7D4] flex justify-center items-center">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
