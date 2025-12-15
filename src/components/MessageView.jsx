import { ArrowLeft, Trash2, Info } from "lucide-react";
import img from "./../assets/Oxford.png";
import { Inbox } from "lucide-react";
import imagee from "./../assets/image_.png";

export default function MessageView() {
  return (
    <div className="flex justify-center items-start min-h-screen mt-4">
      <div className="w-[360px] h-[700px] bg-white rounded-lg shadow-md flex flex-col">
        <div className="flex flex-col items-start space-x-3 justify-between px-4 py-3">
          <div className="flex items-center space-x-3">
            <i className="fa fa-angle-left"></i>
            <div className="flex items-center gap-3">
              <img
                src={img}
                alt="Oxford Circus"
                className="w-10 h-10 rounded-md object-cover"
              />
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[#1381A0]">
                  Oxford Circus Station, London
                </p>
                <p className="text-xs text-gray-500">Okeowo Clinton</p>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 mt-4 items-center gap-3">
            <Inbox />
            <Info className="w-5 h-5 text-gray-500 cursor-pointer" />
            <Trash2 className="w-5 h-5 text-red-500 cursor-pointer" />
          </div>
        </div>

        <p className="text-xs text-center text-gray-400 mt-3">Mar 12, 2021</p>

        <div className="px-4 py-4 !pt-14 !pb-10 overflow-y-auto flex items-center">
          <img
            src={imagee}
            alt=""
            className="w-[30px] relative top-46 rounded-sm h-[30px]"
          />
          <div className="rounded-lg p-4 text-sm text-gray-700 leading-relaxed w-[270px]">
            <p className="mb-3">
              Hello Rokeeb, the hottest property trends in the UK! From charming
              urban flats to serene countryside estates, our latest blog dives
              into the top-selling properties that are capturing buyers' hearts.
              Discover what makes these homes stand out in the competitive
              market, and find your own slice of British real estate. Explore
              the hottest property trends in the UK! From charming urban flats
              to serene countryside estates, our latest blog dives into the
              top-selling properties that are capturing buyers' hearts.
            </p>
          </div>
        </div>

        <div className="border-t border-[#ccc] px-3 py-2">
          <div className="flex flex-col items-start gap-2">
            <textarea
              placeholder="Write a message..."
              className="w-full h-[150px] px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-sky-400"
            ></textarea>
            <div className="flex justify-end w-full">
              <button className="bg-sky-400 hover:bg-sky-500 text-white px-4 py-2 rounded-md text-sm font-medium">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
