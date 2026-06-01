function Loader({ label }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 py-20">
      {/* Spinner */}
      <div className="w-10 h-10 border-4 border-gray-200 border-t-gray-600 rounded-full animate-spin" />

      {/* Text */}
      {label && <p className="text-gray-500 text-sm tracking-wide">{label}</p>}
    </div>
  );
}

export default Loader;
