import AccountHeader from "./Header/AccountHeader";
import Header from "./Header/Header";
import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";
import { useState } from "react";
import graph from "./../assets/graph.png";
import AnalyticsOverview from "./../components/AnalyticsOverview";
import MonthlyReviewChart from "./MonthlyReviewChart";
import Footer from "./../components/Footer/Footer";

function Dashboard() {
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
        <main className="mb-24">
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

          <div className="relative px-2 mt-5">
            <div className="grid grid-cols-2 space-x-3 gap-5">
              <div className="bg-[#ABFFFF] w-[160px] h-[119px] text-md space-y-4 rounded-lg p-2">
                <p className="text-sm">Commision Earned</p>
                <h1 className="font-bold">N3,920.20</h1>
                <div className="flex items-center space-x-2">
                  <img src={graph} alt="" />
                  <span>0.49%</span>
                </div>
              </div>
              <div className="bg-[#B1F0A6] w-[160px] h-[119px] rounded-lg text-md space-y-4 p-2">
                <p>Sales</p>
                <h1 className="font-bold">N3,920.20</h1>
                <div className="flex space-x-2 items-center">
                  <img src={graph} alt="" />
                  <span>0.49%</span>
                </div>
              </div>

              <div className="bg-[#FFA2FF] w-[160px] h-[119px] rounded-lg text-md space-y-4 p-2">
                <p>Clicks</p>
                <h1 className="font-bold">N3,920.20</h1>
                <div className="flex space-x-2 items-center">
                  <img src={graph} alt="" />
                  <span>0.49%</span>
                </div>
              </div>

              <div className="bg-[#FFFF8C] w-[160px] h-[119px] rounded-lg text-md space-y-4 p-2">
                <p>Conversion</p>
                <h1 className="font-bold">N3,920.20</h1>
                <div className="flex space-x-2 items-center">
                  <img src={graph} alt="" />
                  <span>0.49%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 mx-2">
            <h1 className="font-bold">Your affiliate link</h1>
            <div className="flex items-center p-4 bg-[#F5FDFF] rounded-md justify-between mt-4">
              <p>Your affiliate link</p>
              <div className="space-x-4">
                <button>
                  <i className="fa fa-copy"></i>
                </button>
                <button>
                  <i className="fa fa-share-nodes"></i>
                </button>
              </div>
            </div>
          </div>
          <div>
            <AnalyticsOverview />
          </div>
          <div className="bg-[#F5FDFF] px-4 space-y-4 mt-12 p-10">
            <h1 className="text-xl font-bold">Affiliated Properties</h1>
            <table className="space-x-3 space-y-3">
              <tr className="font-bold space-x-3">
                <td>S/N</td>
                <td>Property Name</td>
                <td>Property</td>
              </tr>
              <tr className="space-x-3">
                <td>1</td>
                <td>Oxford Circus Station, London</td>
                <td>$4,250</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Oxford Circus Station, London</td>
                <td>$4,250</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Oxford Circus Station, London</td>
                <td>$4,250</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Oxford Circus Station, London</td>
                <td>$4,250</td>
              </tr>

              <tr>
                <td>6</td>
                <td>Oxford Circus Station, London</td>
                <td>$4,250</td>
              </tr>
            </table>
          </div>
          <div className="mx-3">
            <h1 className="font-bold text-xl"></h1>

            <div>
              <MonthlyReviewChart />
            </div>
          </div>
        </main>
        <div>
          <Footer />
        </div>
      </div>
    </>
  );
}
export default Dashboard;
