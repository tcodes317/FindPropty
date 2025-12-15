function Card({ children }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
      {children}
    </div>
  );
}
