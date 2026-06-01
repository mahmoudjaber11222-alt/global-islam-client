function ContentContainer({ children }) {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-0">
      {/* Inner readable article width */}
      <div className=" font-arabic text-gray-800 leading-loose text-[15px] sm:text-base md:text-lg">
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}

export default ContentContainer;
