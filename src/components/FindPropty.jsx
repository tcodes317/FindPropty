import logo from "./../assets/logo__.png";
import { Link } from "react-router-dom";

function FindPropty() {
  return (
    <>
      <div className="relative">
        <div className="flex flex-col items-center h-[80vh] mt-12 justify-center space-y-38">
          <div className="bg-[#004E64] rounded-2xl flex items-start justify-between flex-col p-6 !py-12 space-y-4 w-full text-white h-[350px]">
            <div>
              <img src={logo} className="w-[250px] mx-auto" alt="" />
            </div>
            <div className="space-y-2">
              <p className="text-sm">Order - 312</p>
              <p className="flex items-center text-2xl">
                <i className="fa fa-gbp"></i>
                <span className="font-bold">405</span>
              </p>
              <p className="text-sm">
                Order Number - 312, Amount: <i className="fa fa-gbp"></i>405
              </p>
            </div>
          </div>
          <div className="px-4 w-full">
            <form action="" method="" className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="border-1 focus:outline-none w-full p-3 rounded-lg border-[#C5F1FD]"
              />
              <div className="flex items-center w-full border-1 border-[#C5F1FD]">
                <input
                  type=""
                  placeholder="pay with"
                  className="w-full p-3 focus:outline-none"
                />
                <select className="w-full">
                  <option>Visa</option>
                </select>
              </div>
              <div className="relative top-12">
                <hr />
                <p className="absolute -top-3 px-3 bg-white left-5">
                  I agree to the terms and conditions
                </p>
              </div>
              <Link
                to="/"
                className="bg-[#1381A0] relative top-18 text-center p-3 rounded-lg text-white block"
              >
                <span>Pay</span>
              </Link>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
export default FindPropty;
