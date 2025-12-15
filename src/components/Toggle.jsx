import { useState } from "react";

function Toggle() {
  const [enabled, setEnabled] = useState(false);

  return (
    <>
      <div
        onClick={() => setEnabled(!enabled)}
        className={`w-[65px] h-[35px] flex items-center rounded-full p-[4px] cursor-pointer
        transition-colors duration-300
        ${enabled ? "bg-[#43A048]" : "bg-gray-200"}`}
      >
        <div
          className={`w-[32px] h-[32px] bg-white rounded-full shadow-md
          transition-transform duration-300
          ${enabled ? "translate-x-[25px]" : "translate-x-0"}`}
        />
      </div>
    </>
  );
}
export default Toggle;
