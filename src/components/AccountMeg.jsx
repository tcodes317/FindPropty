import Header from "./Header/Header";
import { useState, useRef } from "react";
import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";
// import saveIcon from "./../";
import bed from "./../assets/bed.png";
import bath from "./../assets/bath.png";
import chair from "./../assets/chair.png";
import Oxford from "./../assets/oxford.png";
import Footer from "./Footer/Footer";
import directmeg from "./../assets/directmessages.png";
import megImage from "./../assets/megImage.png";
import AccountHeader from "./../components/Header/AccountHeader";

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

const messages = [
  {
    id: 1,
    name: "Okeowo Clinton",
    date: "Mar 12, 2024",
    message: "Hello Rokeeb, I’m interested in one of your properties....",
    avatar: megImage,
  },
  {
    id: 2,
    name: "Okeowo Clinton",
    date: "Mar 12, 2024",
    message: "Hello Rokeeb, I’m interested in one of your properties....",
    avatar: megImage,
  },
  {
    id: 3,
    name: "Okeowo Clinton",
    date: "Mar 12, 2024",
    message: "Hello Rokeeb, I’m interested in one of your properties....",
    avatar: megImage,
  },
  {
    id: 4,
    name: "Okeowo Clinton",
    date: "Mar 12, 2024",
    message: "Hello Rokeeb, I’m interested in one of your properties....",
    avatar: megImage,
  },
];

function AccountMeg() {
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

          <div className="relative hiddn px-3 mt-8">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold">Messages</h1>
              <p className="text-[#1381A0]">2 unread messages</p>
            </div>
            <div className="relative mt-3 flex space-x-1 items-center">
              <div className="flex items-center text-sm">
                <img src={directmeg} alt="" />
                <span>Messages</span>
              </div>
              <div className="flex items-center text-sm">
                <i className="fa fa-bell"></i>
                <span>Notifications</span>
              </div>
              <div className="flex text-sm items-center whitespace-nowrap">
                <i className="fa fa-calendar"></i>
                <span>Scheduled viewings</span>
              </div>
            </div>
            <div className="space-y-4 mt-4">
              {messages.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center overflow-hidden gap-4 rounded-2xl border border-gray-200 bg-white p-4"
                >
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-gray-900">
                        {item.name}
                      </h4>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>

                    <p className="mt-1 text-sm text-gray-500 truncate">
                      {item.message}
                    </p>
                  </div>

                  <span className="text-xl text-gray-400">{">"}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
export default AccountMeg;
