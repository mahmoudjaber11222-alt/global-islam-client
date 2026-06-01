function Subtitle({ children, dir = "rtl" }) {
  return (
    <div dir={dir} className=" px-4 sm:px-6 lg:px-0 mt-4">
      <p
        className="
        font-arabic
        text-gray-600
        text-sm sm:text-base md:text-lg
        leading-relaxed
        relative
        pl-4 pr-4
        before:absolute before:top-0 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-indigo-500 before:to-purple-500 before:rounded-full
        before:left-0 rtl:before:right-0 rtl:before:left-auto
        bg-gray-50/70
        backdrop-blur-sm
        rounded-lg
        shadow-sm
        py-3
        transition-all duration-300
        hover:shadow-md hover:bg-gray-50
        px-4
      
      "
      >
        {children}
      </p>
    </div>
  );
}

export default Subtitle;
