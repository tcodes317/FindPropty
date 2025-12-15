import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import { Link } from "react-router-dom";

function ListProperty() {
  return (
    <>
      <div className="relative flex w-full items-center justify-between h-[100vh] flex-col">
        <div className="w-full">
          <Header />
        </div>
        <main className="mb-24">
          <div className="bg-[#004E64] relative text-white p-4 py-6 pt-10 h-[160px] space-y-3 rounded-2xl">
            <h1 className="text-2xl flex justify-center font-bold text-left">
              List your property
            </h1>
            <p className="text-center px-4">
              List your property with us today in 5 simple steps.
            </p>
          </div>

          <div className="flex flex-col items-center relative w-full left-0 justify-center absolute -top-6">
            <div className="bg-white flex justify-between p-2 w-[300px] rounded-md left-0 text-black">
              <div className="w-[35px] h-[35px] flex items-center z-10 justify-center rounded-lg text-white font-bold bg-[#1381A0]">
                1
              </div>
              <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
                2
              </div>
              <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
                3
              </div>
              <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
                4
              </div>
              <div className="w-[35px] h-[35px] flex items-center z-10 bg-white justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
                5
              </div>
              <div className="absolute w-[80%] top-6 border-1 left-7 border-[#004E64]"></div>
            </div>
          </div>
          <div className="px-4 mt-12">
            <h1 className="font-bold text-2xl w-[250px]">
              Tell us about your property
            </h1>
            <form action="" method="POST">
              <div className="mt-5 space-y-5">
                <input
                  type="text"
                  placeholder="Enter your address"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />
                <input
                  type="text"
                  placeholder="Address Line 1"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />

                <input
                  type="text"
                  placeholder="Address Line 2"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />

                <input
                  type="text"
                  placeholder="Town"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />

                <input
                  type="text"
                  placeholder="Postcode"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />
              </div>
            </form>
          </div>

          <div className="px-4 mt-12">
            <h1 className="font-bold text-2xl w-[250px]">
              Enter your property preference
            </h1>
            <form action="" method="POST">
              <div className="mt-5 space-y-5">
                <input
                  type="text"
                  placeholder="Price PCM"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />
                <input
                  type="text"
                  placeholder="Deposit Amount"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />

                <input
                  type="date"
                  placeholder="Date available dd/mm/yyy"
                  required
                  className="border-1 p-3 rounded-lg border-[#C5F1FD] w-full"
                />
              </div>
            </form>
          </div>
          <Link
            to="/"
            className="p-4 text-center rounded-xl font-semibold bg-[#1381A0] mx-4 mt-12 block text-white"
          >
            <span>Continue</span>
            <i className="fa fa-angle-right"></i>
          </Link>
        </main>
        <Footer />
      </div>
    </>
  );
}
export default ListProperty;
