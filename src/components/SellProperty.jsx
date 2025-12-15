import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { useState, useRef } from "react";
import estate from "./../assets/estate.png";
import fittings from "./../assets/fittings.png";
import home from "./../assets/home.png";
import lady from "./../assets/lady.png";
import homedollar from "./../assets/home-dollar.png";
import {
  ChevronDown,
  Hand,
  Bed,
  Bath,
  Armchair,
  Eye,
  ChevronLeft,
  ChevronRight,
  Heart,
  Users,
  MessageCircle,
  ClipboardCheck,
  Headset,
  ArrowRight,
} from "lucide-react";
import avt from "./../assets/avatar.png";
import fit from "./../assets/fittings.png";

function SellProperty() {
  const sliderRef = useRef(null);

  const screenWidth = 338;

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -screenWidth, behavior: "smooth" });
  };

  const properties = Array(8).fill({
    price: "$2,250",
    title: "Bungalow for rent",
    location: "Bariga, Lagos State",
    views: 200,
    image: fit,
  });

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: screenWidth, behavior: "smooth" });
  };
  const reviews = new Array(6).fill(0).map((_, i) => ({
    id: i + 1,
    name: "Guy Hawkins (Landlord)",
    date: "Jun 21, 2021",
    text: "Our property sale was professionally handled by Linked Bricks throughout the entire process...",
    avatar: avt,
    rating: 5,
  }));

  const im = [estate, fittings, estate];
  const [fade, setFade] = useState(false);
  const [index, setIndex] = useState(0);

  const changeImage = (i) => {
    setFade(true);
    setTimeout(() => {
      setIndex(i);
      setFade(false);
    }, 300);
  };

  return (
    <>
      <Header />
      <main>
        <section>
          <div className="w-full flex items-center justify-center bg-white p-4">
            <div className="bg-white rounded-2xl flex flex-col items-center">
              <img
                src={im[index]}
                alt="House"
                className={`w-[500px] h-[280px] object-cover rounded-2xl transition-opacity duration-500 ${
                  fade ? "opacity-0" : "opacity-100"
                }`}
              />

              <div className="flex gap-2 mt-4">
                {im.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => changeImage(i)}
                    className={`w-3 h-3 rounded-full border border-black ${
                      index === i ? "bg-black" : "bg-white"
                    }`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="mt-4 px-4">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold">
              Sell or Let your Property
            </h1>
            <p>
              Confidently sell your property or effortlessly find the perfect
              tenant by listing with us
            </p>
          </div>

          <div className="flex items-center space-x-3 mt-5 mb-14">
            <button className="flex space-x-2 p-3 bg-[#1381A0] text-white rounded-xl items-center">
              <img src={home} alt="" />
              <span>Sell Property</span>
            </button>
            <button className="flex space-x-2 items-center bg-[#1381A0] p-3 text-white rounded-xl">
              <img src={home} alt="" />
              <span>Rent Property</span>
            </button>
          </div>
        </section>
        <section>
          <div className="w-[344px] mx-auto bg-[#004E64] min-h-screen text-white px-4 py-6">
            <h2 className="text-2xl font-bold mb-6">Why Choose Us</h2>

            <div className="bg-[#146278] rounded-2xl p-5 mb-5">
              <Hand size={42} className="text-teal-200 mb-3" />
              <h3 className="text-lg font-semibold mb-1">
                Zero Stress House Hunting
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                Say goodbye to tedious property searches. Our intuitive platform
                allows effortless filtering for hassle-free results.
              </p>
            </div>

            <div className="bg-[#146278] rounded-2xl p-5 mb-5">
              <Users size={42} className="text-teal-200 mb-3" />
              <h3 className="text-lg font-semibold mb-1">No Middlemen</h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                We have eliminated intermediaries, granting you more control for
                faster, direct real estate interactions and decisions.
              </p>
            </div>

            <div className="bg-[#146278] rounded-2xl p-5 mb-5">
              <MessageCircle size={42} className="text-teal-200 mb-3" />
              <h3 className="text-lg font-semibold mb-1">
                Direct Communication
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                We enable you to have direct communication with landlords for
                questions, negotiations, and transparent experiences.
              </p>
            </div>

            <div className="bg-[#146278] rounded-2xl p-5 mb-5">
              <ClipboardCheck size={42} className="text-teal-200 mb-3" />
              <h3 className="text-lg font-semibold mb-1">Verified Listings</h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                Browse with confidence — Linked Bricks verifies all listings for
                your safety and quality assurance.
              </p>
            </div>

            <div className="bg-[#146278] rounded-2xl p-5">
              <Headset size={42} className="text-teal-200 mb-3" />
              <h3 className="text-lg font-semibold mb-1">
                Dedicated Customer Support
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                Our dedicated customer support team is ready to assist you at
                every step of your property search journey.
              </p>
            </div>
          </div>
        </section>
        <section className="px-4 space-y-4 mt-12">
          <h1 className="text-xl font-bold">How it works</h1>
          <p>
            Unlock your property's potential and become a hero for home seekers.
            List with us today for maximum exposure and seamless transactions.
            Here's how it works.
          </p>
          <div className="relative flex items-center justify-center">
            <img src={lady} alt="" />
            <div className="border-1 w-[80px] flex items-center rounded-xl justify-center text-4xl h-[80px] absolute">
              <i className="fa fa-play text-white"></i>
            </div>
          </div>
          <div className="relative space-y-8 mt-8">
            <div className="flex space-x-2 items-center">
              <img src={homedollar} alt="" />
              <span className="text-sm">
                Add details of your property including photos and description
              </span>
            </div>
            <div className="flex space-x-2 items-center">
              <img src={homedollar} alt="" />
              <span className="text-sm">Once ready, tick the box</span>
            </div>
            <div className="flex space-x-2 items-center">
              <img src={homedollar} alt="" />
              <span className="text-sm">Our team of experts review</span>
            </div>
            <div className="flex space-x-2 items-center">
              <img src={homedollar} alt="" />
              <span className="text-sm">Your listing goes live!</span>
            </div>

            <div className="flex space-x-2 items-center">
              <img src={homedollar} alt="" />
              <span className="text-sm">Cancel anytime - hassle-free!</span>
            </div>
            <div className="flex items-center space-x-3 mt-12 mb-8">
              <button className="p-2 bg-[#1381A0] space-x-2 rounded-xl text-white flex items-center">
                <img src={home} alt="" />
                <span>Sell Property</span>
              </button>
              <button className="bg-[#1381A0] text-white rounded-xl space-x-2 p-2 flex items-center">
                <img src={home} alt="" />
                <span>Rent Property</span>
              </button>
            </div>
          </div>
          <div className="w-full my-18 mt-9 max-w-[344px] mx-auto bg-[#F1FAFF] p-4 font-sans">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-[20px] font-semibold m-0">
                  Customer Reviews
                </h2>
                <p className="text-gray-600 mt-4">
                  See what our client’s are saying
                </p>
              </div>

              <button className="w-11 h-11 rounded-xl bg-[#00B7D4] text-white flex justify-center items-center">
                {/* <ArrowRight size={22} /> */}
                <i className="fa fa-angle-right text-black"></i>
              </button>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-3 hide-scrollbar">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="w-[280px] bg-white rounded-xl p-3 shadow-md flex-shrink-0"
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

                  <p className="mt-3 text-[12px] text-gray-700">
                    {review.text}
                  </p>

                  <div className="flex justify-between items-center mt-3">
                    <div className="text-[20px] text-black">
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

          <div className="">
            <h2 className="text-2xl font-bold px-1">Featured Properties</h2>
            <div className="relative mt-8 w-full">
              <div
                ref={sliderRef}
                className="
                          flex 
                          gap-4 
                          overflow-x-auto 
                          scroll-smooth 
                          no-scrollbar 
                          pb-4 
                        "
                style={{ width: "344px" }}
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
                              border 
                              overflow-hidden
                            "
                  >
                    <div className="relative w-full h-52">
                      <img
                        src={p.image}
                        className="w-full h-full object-cover"
                      />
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
                  onClick={scrollLeft}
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
        </section>
      </main>

      <div className="mt-18">
        <Footer />
      </div>
    </>
  );
}

export default SellProperty;
