function Button({ children, className }) {
  return (
    <button
      className={`inline-block space-x-2 bg-[#C5F1FD] px-3 rounded-lg py-2 text-sm font-medium transition active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}
