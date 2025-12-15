export default function MonthlyReview() {
  return (
    <div className="mt-4 flex items-center justify-center bg-white">
      <div className="bg-[#F4FBFC] w-[350px] px-6 py-8">
        <h1 className="text-[22px] font-bold text-black mb-6">
          Monthly Review
        </h1>

        <div className="flex justify-center mb-8">
          <svg width="260" height="260" viewBox="0 0 260 260">
            <path
              d="
                M130 130
                L130 20
                A110 110 0 1 1 46 196
                Z
              "
              fill="#06B6C9"
            />

            <path
              d="
                M130 130
                L46 196
                A110 110 0 0 1 130 20
                Z
              "
              fill="#EAB308"
            />

            <text
              x="175"
              y="145"
              fill="white"
              fontSize="22"
              fontWeight="700"
              textAnchor="middle"
            >
              60%
            </text>

            <text
              x="80"
              y="120"
              fill="white"
              fontSize="22"
              fontWeight="700"
              textAnchor="middle"
            >
              40%
            </text>
          </svg>
        </div>

        <div className="flex justify-center gap-10 text-[18px] font-semibold">
          <div className="flex items-center gap-3">
            <span className="w-5 h-5 bg-[#06B6C9]"></span>
            <span>Clicks</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-5 h-5 bg-[#EAB308]"></span>
            <span>Sales</span>
          </div>
        </div>
      </div>
    </div>
  );
}
