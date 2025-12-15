import AccountHeader from "./Header/AccountHeader";
import Header from "./Header/Header";
import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";
import { useState } from "react";
import { Phone, Share2, Trash2, Bed, Bath, Sofa } from "lucide-react";
import img from "./../assets/ho.png";
import Footer from "./../components/Footer/Footer";

function SavedProperty() {
  const tabs = [
    "Dashboard",
    "Profile",
    "Settings",
    "Affiliate",
    "Billing",
    "Security",
    "Notifications",
  ];

  const properties = [
    {
      id: 1,
      title: "Oxford Circus Station, London",
      image: img,
      price: "$4,250",
      date: "23/08/2023",
      saved: "2 days ago",
      beds: 3,
      baths: 2,
      chairs: 2,
    },
    {
      id: 2,
      title: "Oxford Circus Station, London",
      image: img,
      price: "$4,250",
      date: "23/08/2023",
      saved: "2 days ago",
      beds: 3,
      baths: 2,
      chairs: 2,
    },
  ];

  const [active, setActive] = useState("Dashboard");

  return (
    <>
      <div className="relative">
        <Header />

        <main>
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

          {/** Slider Drop End */}

          <div className="relative top-12 px-3">
            <div className="flex justify-between items-center">
              <h1 className="font-bold text-lg">Saved Properties</h1>
              <p className="text-[#1381A0]">2 properties</p>
            </div>
            <div className="flex items-start space-x-6 mt-4">
              <div className="border-b-1 pb-2 space-x-2">
                <i className="fa fa-gift"></i>
                <span>For Sale</span>
              </div>
              <div className="space-x-2">
                <i className="fa fa-home"></i>
                <span>For rent</span>
              </div>
            </div>
            <div className="grid gap-6 mt-4 mx-auto">
              {properties.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl overflow-hidden border-none bg-white"
                >
                  <img
                    src={item.image}
                    alt="property"
                    className="w-full rounded-xl h-56 object-cover"
                  />

                  <div className="flex itemsflex items-center justify-between px-1 py-3">
                    <button className="border rounded-full px-4 py-1 text-sm">
                      <i className="fa fa-angle-left"></i>
                      <span>Park Homes</span>
                    </button>

                    <div className="flex gap-4">
                      <Phone size={18} />
                      <Share2 size={18} />
                      <Trash2 size={18} className="text-red-500" />
                    </div>
                  </div>

                  <div className="px-1 pb-4">
                    <h3 className="font-semibold text-lg">{item.title}</h3>

                    <p className="text-sm text-teal-700 font-medium mt-2">
                      Property Status
                    </p>

                    <div className="text-sm mt-2 space-y-1">
                      <p>Price: {item.price}</p>
                      <p>Date Listed: {item.date}</p>
                      <p>Saved: {item.saved}</p>
                    </div>
                  </div>

                  <div className="bg-black text-white flex rounded-xl justify-around py-3 text-sm">
                    <span className="flex items-center gap-1">
                      <Bed size={16} /> {item.beds} beds
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath size={16} /> {item.baths} baths
                    </span>
                    <span className="flex items-center gap-1">
                      <Sofa size={16} /> {item.chairs} chairs
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
        <div className="mt-40">
          <Footer />
        </div>
      </div>
    </>
  );
}
export default SavedProperty;
