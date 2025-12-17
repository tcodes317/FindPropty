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
import fit from "./../../assets/fittings.png";

const properties = Array(8).fill({
  price: "$2,250",
  title: "Bungalow for rent",
  location: "Bariga, Lagos State",
  views: 200,
  image: fit,
});

export default function CarouselGrid() {
  const [location, setLocation] = useState("");

  const sliderRef = useRef(null);

  const screenWidth = 338;

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -screenWidth, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: screenWidth, behavior: "smooth" });
  };

  return (
    <>
      <div className="w-full bg-white">
        <div className="relative w-full">
          {/* <div
            ref={sliderRef}
            className="
            flex 
            gap-4 
            overflow-x-auto 
            scroll-smooth 
            no-scrollbar 
            pb-4 
            px-3 mx-auto min-[344px]:w-[344px] min-[768px]:!w-full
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
                border 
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
          </div> */}

          {/* NAV BUTTONS */}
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
    </>
  );
}
