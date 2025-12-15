import logo from "./../assets/logo___.png";
import Star from "./../components/Star";

function Rating() {
  return (
    <>
      <div className="relative flex items-center justify-center h-[100vh]">
        <div className="w-[300px] p-4 shadow-xl shadow-lg rounded-lg space-y-4 text-center">
          <div className="flex items-center justify-center">
            <img src={logo} alt="" />
          </div>
          <p>Rate your Real Estate Journey with Us</p>
          <h1 className="font-bold px-4">
            We'll like to know how Findpropty works for you
          </h1>
          <div>
            <Star />
          </div>
          <div className="flex items-center mt-8 justify-center space-x-18">
            <button className="text-red-500">Terrible</button>
            <button className="text-[#43A048]">Amazaing!</button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Rating;
