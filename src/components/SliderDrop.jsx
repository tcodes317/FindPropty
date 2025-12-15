import built from "./../assets/building.png";
import meg from "./../assets/message.png";
import save from "./../assets/message__.png";

function SliderDrop() {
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
    </>
  );
}

export default SliderDrop;
