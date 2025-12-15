import AccountHeader from "./Header/AccountHeader";
import Header from "./Header/Header";
import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";
import { useState } from "react";
import Toggle from "./Toggle";
import Footer from "./Footer/Footer";

function Preference() {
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

        <main className="mb-62">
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

          <div className="relative top-12 px-3">
            <div className="space-y-2">
              <h1 className="text-xl font-bold">Manage Preferences</h1>
              <p>Manage your marketing preferences</p>
            </div>
            <div className="relative top-4">
              <div className="p-2 flex items-center space-x-3">
                <div className="border-1 border-[#E8E8E8] rounded-2xl p-3">
                  <h1 className="text-xl font-bold">Stay informed</h1>
                  <p>
                    Exciting property news, survays and offers from FindPropty
                  </p>
                </div>
                <div>
                  <Toggle />
                </div>
              </div>
              <div className="p-2 flex items-center space-x-3">
                <div className="border-1 border-[#E8E8E8] rounded-2xl p-3">
                  <h1 className="text-xl font-bold">New Homes Offers</h1>
                  <p>
                    Updates on new build properties in your search area from new
                    build developers.
                  </p>
                </div>
                <div>
                  <Toggle />
                </div>
              </div>

              <div className="p-2 flex items-center space-x-3">
                <div className="border-1 border-[#E8E8E8] rounded-2xl p-3">
                  <h1 className="text-xl font-bold">Partner Offers</h1>
                  <p>
                    Latest money-saving offers from zoopla's chosen property and
                    financial partners.
                  </p>
                </div>
                <div>
                  <Toggle />
                </div>
              </div>
            </div>
          </div>
        </main>
        <div className="">
          <Footer />
        </div>
      </div>
    </>
  );
}
export default Preference;
