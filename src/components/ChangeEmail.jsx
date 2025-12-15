import Header from "./../components/Header/Header";
import Footer from "./../components/Footer/Footer";
import AccountHeader from "./Header/AccountHeader";
import { useState } from "react";
import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";
import { Link } from "react-router-dom";
import eq from "./../assets/eq.png";
import key from "./../assets/key.png";
import me from "./../assets/mes.png";
import mg from "./../assets/me.png";

function ChangeEmailAddress() {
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
        <main className="mb-54">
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
          <div className="px-2 bg-white w-[300px] p-2 shadow-lg relative z-20">
            <nav className="flex flex-col">
              <Link to="/" className="p-2 flex items-center space-x-2">
                <img src={eq} alt="" />
                <span>Manage preferences</span>
              </Link>
              <Link
                to="/"
                className="p-2 flex items-center space-x-2 rounded-lg"
              >
                <img src={key} alt="" />
                <span>Change password</span>
              </Link>

              <Link
                to="/"
                className="p-2 bg-[#98E4F9] flex items-center space-x-2 rounded-lg"
              >
                <img src={me} alt="" />
                <span>Change email address</span>
              </Link>

              <Link
                to="/"
                className="p-2 flex items-center space-x-2 rounded-lg"
              >
                <img src={mg} alt="" />
                <span>Sign out</span>
              </Link>
            </nav>
          </div>

          <div className="relative px-4 top-12">
            <div className="">
              <h1 className="text-xl font-bold">Change Email Address</h1>
              <p className="text-md font-semibold mt-2 px-4 pl-0">
                Current email address
              </p>
            </div>
            <div className="flex relative flex-col mt-4 space-y-3">
              <div className="flex border-1 border-[] focus:outline-none rounded-lg items-center pr-3">
                <input
                  type="password"
                  placeholder="email@example.com"
                  className="w-full p-2"
                />
                <i className="fa fa-eye"></i>
              </div>
              <div className="flex items-center rounded-lg focus:outline-none border-1 border-[] pr-3">
                <input
                  type="password"
                  placeholder="New email address"
                  className="w-full p-2"
                />
                <i className="fa fa-eye"></i>
              </div>
              <div className="">
                <button className="p-3 rounded-lg bg-[#1381A0]/60 text-[#101010]/40">
                  <span>Change email address</span>
                </button>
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
export default ChangeEmailAddress;
