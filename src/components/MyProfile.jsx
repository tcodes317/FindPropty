import Header from "./../components/Header/Header";

import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";
import AccountHeader from "./Header/AccountHeader";
import { useState } from "react";
import profile from "./../assets/profileimage.png";
import Footer from "./Footer/Footer";
import { Link } from "react-router-dom";

function MyProfile() {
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
        <main className="mb-42">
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
          <div className="px-4 relative top-8">
            <div className="space-y-6">
              <h1 className="text-xl font-bold">My Profile</h1>
              <img src={profile} alt="" />
            </div>
            <div>
              <div className="flex items-center mt-8 justify-between w-[280x] mx-auto">
                <button className=" p-2 px-0">Personal Info</button>
                <button className="border-b-1 p-2 px-0">Business Info</button>
              </div>
              <div className="mt-8 hidden">
                <h1 className="font-bold text-lg">Personal Info</h1>
                <form action="" method="" className="mt-4 space-y-3">
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Full name
                    </label>
                    <input
                      type="name name"
                      required
                      className="border-1 border-[#C5F1FD] p-2"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Telephone number
                    </label>
                    <input
                      type="+000-000-000-00"
                      required
                      className="border-1 border-[#C5F1FD] p-2"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Email address
                    </label>
                    <input
                      type="+000-000-000-00"
                      required
                      className="border-1 border-[#C5F1FD] p-2"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Physical address
                    </label>
                    <input
                      type="00000"
                      required
                      className="border-1 p-2 border-[#C5F1FD]"
                    />
                  </div>
                  <div className="w-full flex justify-end">
                    <Link
                      to="/"
                      className="bg-[#1381A0] py-3 px-8 text-white font-bold rounded-lg"
                    >
                      Save
                    </Link>
                  </div>
                </form>
              </div>

              <div className="mt-8 hiden">
                <h1 className="font-bold text-lg">Business Info</h1>
                <form action="" method="" className="mt-4 space-y-3">
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Brand name
                    </label>
                    <input
                      type="name name"
                      required
                      placeholder="name name"
                      className="border-1 border-[#C5F1FD] p-2"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Telephone number
                    </label>
                    <input
                      type="+000-000-000-00"
                      required
                      placeholder="+000-000-000-00"
                      className="border-1 border-[#C5F1FD] p-2"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="000000"
                      className="border-1 border-[#C5F1FD] p-2"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Office address
                    </label>
                    <input
                      type="text"
                      placeholder="000000"
                      required
                      className="border-1 p-2 border-[#C5F1FD]"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Business registration
                    </label>
                    <input
                      type="text"
                      placeholder="000000"
                      required
                      className="border-1 p-2 border-[#C5F1FD]"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label for="" className="font-bold">
                      Company description
                    </label>
                    <textarea
                      placeholder="000000"
                      className="h-[150px] p-2 border-[#C5F1FD] border-1"
                    ></textarea>
                  </div>
                  <div className="w-full flex justify-end">
                    <Link
                      to="/"
                      className="bg-[#1381A0] py-3 px-8 text-white font-bold rounded-lg"
                    >
                      Save
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </main>
        <div className="mt-4">
          <Footer />
        </div>
      </div>
    </>
  );
}
export default MyProfile;
