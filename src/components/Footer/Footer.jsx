import facebook from "./../../assets/facebook.png";
import linkedin from "./../../assets/linkedin.png";
import youtube from "./../../assets/youtube.png";
import instagram from "./../../assets/instagram.png";

export default function Footer() {
  return (
    <>
      <footer className="w-full bg-[#0C566B] text-white pt-16 pb-10 px-4 mx-auto">
        <div className="-mt-21 mb-10">
          <div className="bg-white md:w-[500px] mx-auto p-1 space-x-2 rounded-lg px-2 shadow-md flex overflow-hidden h-12">
            <input
              type="text"
              className="flex-1 w-full px-4 border-1 text-black border-none outline-none"
              placeholder="Subscribe to our newsletter"
            />
            <button className="bg-[#3CA2B0] rounded-lg text-white px-4 text-sm font-medium">
              Subscribe
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 text-sm">
          <div className="md:hidden">
            <p className="font-semibold mb-1">Add Listing</p>
            <p className="text-gray-200">Sell your property</p>
            <p className="text-gray-200">Let your property</p>
          </div>

          <div className="md:hidden">
            <p className="font-semibold mb-1">Rent a property</p>
            <p className="font-semibold">Buy a property</p>
          </div>

          <div className="md:hidden">
            <p className="font-semibold mb-1">About us</p>
          </div>

          <div className="md:hidden">
            <p className="font-semibold mb-1">Privacy policy</p>
          </div>

          <div className="md:hidden">
            <p className="font-semibold mb-1">Contact us</p>
          </div>

          <div className="md:hidden">
            <p className="font-semibold mb-1">Terms of use</p>
          </div>
        </div>
        <div className="md:grid md:grid-cols-4 md:px-4">
          <nav className="flex flex-col space-y-4">
            <h1 className="font-bold">Add Listing</h1>
            <span>Sell your property</span>
            <span>Let your property</span>
          </nav>
          <nav className="flex flex-col space-y-4">
            <a>Rent a property</a>
            <a>Buy a property</a>
          </nav>
          <nav className="flex flex-col space-y-4">
            <a>About Us</a>
            <a>Contact Us</a>
          </nav>
          <nav className="flex flex-col space-y-4">
            <a>Privacy Policy</a>
            <a>Terms of use</a>
          </nav>
        </div>

        <div className="border-t border-white/40 my-6"></div>

        <div className="flex justify-end space-x-6 mb-4">
          <img src={facebook} alt="" />
          <img src={linkedin} alt="" />
          <img src={youtube} alt="" className="w-[25px]" />
          <img src={instagram} alt="" />
        </div>

        <p className="text-right text-[12px] text-gray-200">
          © 2024 Findpropty. All rights reserved.
        </p>
      </footer>
    </>
  );
}
