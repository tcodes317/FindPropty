import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import { Link } from "react-router-dom";
import { useState } from "react";
import img from "./../assets/terrace.png";
import imgi from "./../assets/house.png";
import AccountHeader from "./Header/AccountHeader";

function ListPropertyI() {
  const properties = [
    {
      title: "Bungalow",
      image: imgi,
    },
    {
      title: "Terraced House",
      image: img,
    },
    {
      title: "Park House",
      image: img,
    },
  ];

  const [active, setActive] = useState(0);
  return (
    <>
      <div className="relative flex w-full items-center justify-between h-[100vh] flex-col">
        <div className="w-full">
          <Header />
        </div>
        <main className="mb-24">
          <AccountHeader />

          <div className="flex flex-col items-center relative w-full left-0 justify-center absolute -top-4">
            <div className="bg-white flex justify-between p-2 w-[300px] rounded-md left-0 text-black">
              <div className="w-[35px] h-[35px] flex items-center z-10 justify-center rounded-lg text-white font-bold bg-[#1381A0]">
                <i className="fa fa-check"></i>
              </div>
              <div className="w-[35px] text-white h-[35px] flex items-center z-10 justify-center bg-[#1381A0] rounded-lg font-bold border-[#1381A0] border-1 text-black">
                <i className="fa fa-check"></i>
              </div>
              <div className="w-[35px] h-[35px] flex bg-[#1381A0] text-white items-center z-10 justify-center rounded-lg font-bold border-[#1381A0] border-1 text-black">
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
          <div className="px-4 mt-12 space-y-2">
            <h1 className="font-bold text-lg w-[250px]">Viewings Package</h1>
            <p>
              The Viewings Package takes the hassle out of letting your property
              by allowing us to do the viewings for you.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">
                  Yes, please I would like you to arrange the viewings for me
                </span>
                <span className="flex items-center -space-x-1">
                  <i className="fa fa-pound-sign"></i>
                  <p>10</p>
                </span>
              </div>
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">
                  No thanks, I don't need you to arrange the viewings for me
                </span>
                <span className="flex items-center -space-x-1">
                  <p>Free</p>
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 mt-12 space-y-2">
            <h1 className="font-bold text-lg w-[250px]">Tenant References</h1>
            <p>Would you like us to obtain tenant reference for you?</p>
            <div className="mt-8 space-y-4">
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">
                  I would like you to obtain tenant reference
                </span>
                <span className="flex items-center -space-x-1">
                  <i className="fa fa-pound-sign"></i>
                  <p>10</p>
                </span>
              </div>
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">
                  No thanks, I'll get my own tenant references
                </span>
                <span className="flex items-center -space-x-1">
                  <p>Free</p>
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 mt-12 space-y-2">
            <h1 className="font-bold text-lg w-[250px]">Tenant agreement</h1>
            <p>Would you like us to organise the tenancy agreement?</p>
            <div className="mt-8 space-y-4">
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">I would like a tenancy agreement</span>
                <span className="flex items-center -space-x-1">
                  <i className="fa fa-pound-sign"></i>
                  <p>10</p>
                </span>
              </div>
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">
                  No thanks, I'll stick with my own tenant references
                </span>
                <span className="flex items-center -space-x-1">
                  <p>Free</p>
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 mt-12 space-y-2">
            <h1 className="font-bold text-lg w-[250px]">
              Energy Performance Certificate
            </h1>
            <p>
              You will need an Energy Performance Certificate to let your
              property. If you don't already have an Energy Performance
              Certificate, or your Energy Performance Certificate is over 10
              years old, we can produce one for you.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">I would like a tenancy agreement</span>
                <span className="flex items-center -space-x-1">
                  <i className="fa fa-pound-sign"></i>
                  <p>10</p>
                </span>
              </div>
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg justify-between">
                <span className="">No thanks, I don't need it</span>
                <span className="flex items-center -space-x-1">
                  <p>Free</p>
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 mt-12 space-y-2">
            <h1 className="font-bold text-lg w-[250px]">Gas Certificate</h1>
            <p>
              You will need an Energy Performance Certificate to let your
              property. If you don't already have an Energy Performance
              Certificate, or your Energy Performance Certificate is over 10
              years old, we can produce one for you.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">I would like a tenancy agreement</span>
                <span className="flex items-center -space-x-1">
                  <i className="fa fa-pound-sign"></i>
                  <p>10</p>
                </span>
              </div>
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg justify-between">
                <span className="">No thanks, I don't need it</span>
                <span className="flex items-center -space-x-1">
                  <p>Free</p>
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 mt-12 space-y-2">
            <h1 className="font-bold text-lg w-[250px]">Property Management</h1>
            <p>
              We offer property management with or without the rent guarantee
              option. The Rent Guarantee option is for rents up to{" "}
              <i className="fa fa-pound-sign"></i>2200 per month. Conditions may
              apply.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg">
                <span className="">I would like you to manage my property</span>
                <span className="flex items-center -space-x-1">
                  <i className="fa fa-pound-sign"></i>
                  <p>10</p>
                </span>
              </div>
              <div className="flex font-bold items-start p-2 border-1 border-[#C5F1FD] bg-[#F5FDFF] rounded-lg justify-between">
                <span className="">
                  No thanks, I don't need property management
                </span>
                <span className="flex items-center -space-x-1">
                  <p>Free</p>
                </span>
              </div>
            </div>
          </div>
          <div className="flex mx-4 space-x-4 items-center">
            <Link
              to="/"
              className="p-4 text-center block w-[60px] rounded-xl font-semibold bg-[#1381A0] ml-0 mt-5 block text-white"
            >
              <i className="fa fa-angle-left"></i>
            </Link>
            <Link
              to="/"
              className="p-4 text-center block w-full rounded-xl font-semibold bg-[#1381A0] mt-5 block text-white"
            >
              <span>Continue</span>
              <i className="fa fa-angle-right"></i>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
export default ListPropertyI;
