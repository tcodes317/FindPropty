import { Link } from "react-router-dom";
import logo from "./../../assets/logo.png";
import home from "./../../assets/home.png";
import logoo from "./../../assets/logoo.png";

function Header() {
  return (
    <>
      <header className="relative">
        <div className="flex p-4 px-4 items-center justify-between">
          <div>
            <i className="fas fa-bars lg:!hidden text-2xl"></i>
            <img src={logoo} alt="" className="hidden lg:block" />
          </div>
          <div className="absolute hidden lg:block sm:relative bg-white top-0 left-0 w-[100%] h-[100vh] lg:!h-auto lg:!w-auto">
            <nav className="lg:flex flex-col flex lg:flex-row lg:items-center">
              <Link to="/" className="p-3">
                Home
              </Link>
              <Link to="/" className="p-3">
                For Sale
              </Link>
              <Link className="p-3" to="/">
                For rent
              </Link>
              <Link className="p-3" to="/">
                Forum
              </Link>
              <Link className="p-3" to="/">
                Sign In
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="p-3 lg:flex lg:items-center bg-[#1381A0] hidden lg:block text-white space-x-3 rounded-lg flex items-center"
            >
              <img src={home} alt="" className="" />
              <span>Add Listing</span>
            </Link>
            <img src={logo} alt="" className="lg:hidden" />
          </div>
        </div>
      </header>
    </>
  );
}
export default Header;
