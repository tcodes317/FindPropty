function Successful() {
  return (
    <>
      <div className="relative flex items-center h-[100vh]">
        <div className="flex items-center flex-col justify-between h-[70vh] py-10 shadow-lg ">
          <div className="text-center">
            <h1 className="flex justify-center items-center font-bold text-2xl mx-auto">
              <span>Congratulations!</span>
              <img src="" alt="" />
            </h1>
            <p className="text-xl">
              Your property have successfully been listed on Linked Bricks!
            </p>
          </div>
          <div>
            <button className="bg-[#1381A0] p-4 rounded-xl px-5 text-white font-bold">
              <span>Go to Dashboard</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Successful;
