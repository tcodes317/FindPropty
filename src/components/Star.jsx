import { useState } from "react";

export default function StarRating() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="space-x-2 my-5">
      {[0, 1, 2, 3, 4].map((index) => (
        <i
          key={index}
          onClick={() => setActiveIndex(index)}
          className={`fa fa-star text-2xl cursor-pointer p-2 rounded
            ${
              activeIndex !== null && index <= activeIndex
                ? "text-yellow-400 text-white"
                : "bg-transparent text-[#E8E8E8]"
            }`}
        />
      ))}
    </div>
  );
}
