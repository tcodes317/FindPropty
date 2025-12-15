export default function AnalyticsOverview() {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const stats = [
    {
      title: "Earned",
      value: "₦3920.20",
      bg: "bg-cyan-100",
      text: "#01B8C6",
    },
    {
      title: "Sales",
      value: "1,200",
      bg: "bg-green-100",
      text: "#438238",
    },
    {
      title: "Clicks",
      value: "1,200",
      bg: "bg-yellow-100",
      text: "#E8AE00",
    },
  ];

  return (
    <div className="bg-[#f6fcfc] p-6 rounded-xl max-w-4xl">
      <h2 className="text-lg font-semibold mb-4">Analytical Overview</h2>

      <div className="flex gap-3 mb-6">
        <div className="flex flex-col justify-between text-xs text-gray-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>₦100</span>
          ))}
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-12 h-40 border-l border-b border-dashed border-gray-300">
            {months.map((month) => (
              <div
                key={month}
                className="flex flex-col justify-between items-center"
              >
                <div className="w-full h-full border-r border-dashed border-gray-200" />
                <span className="text-xs text-gray-500 mt-1">{month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {stats.map((item, i) => (
          <div key={i} className={`${item.bg} p-4 rounded-lg text-center`}>
            <p style={{ color: item.text }} className={`text-sm text-gray-600`}>
              {item.title}
            </p>
            <h3 className="text-base font-semibold mt-1">{item.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
