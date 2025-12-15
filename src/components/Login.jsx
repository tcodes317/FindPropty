import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { Link } from "react-router-dom";
import google from "./../assets/google.png";

function Login() {
  return (
    <>
      <div className="flex flex-col justify-between h-[100vh]">
        <Header />
        <main className="px-5 mb-18">
          <h1 className="text-2xl font-bold">Welcome back, Login</h1>
          <p className="mt-2">
            No account?{" "}
            <Link to="/sign-up" className="text-[#1381A0] font-bold">
              Sign up
            </Link>
          </p>
          <form action="" method="POST" className="space-y-4 mt-8">
            <div className="space-y-1">
              <label for="" className="block">
                Email address
              </label>
              <input
                type="email"
                required
                placeholder="Input your email address"
                className="border-1 focus:outline-none border-[#C5F1FD] w-full p-3 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <label for="" className="block">
                Password
              </label>
              <input
                type="email"
                required
                placeholder="Input your email address"
                className="border-1 focus:outline-none border-[#C5F1FD] w-full p-3 rounded-lg"
              />
            </div>
            <Link to="/forgot-password">Forgot Password?</Link>
            <Link
              to="/"
              className="text-white bg-[#1381A0] block mt-5 text-center p-3 rounded-lg font-bold"
            >
              <button>Continue</button>
            </Link>
          </form>

          <div className="relative my-12">
            <div className="flex relative items-center justify-center">
              <hr className="absolute w-full bg-white bottom-2.5" />
              <p className="bg-white relative z-10 px-2 inline-block">
                Or sign in with
              </p>
            </div>
            <div className="flex items-center justify-center space-x-7 mt-8">
              <Link to="/">
                <img src={google} alt="" />
              </Link>
              <Link to="/">
                <i className="fab fa-facebook text-3xl text-blue-500"></i>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
export default Login;
