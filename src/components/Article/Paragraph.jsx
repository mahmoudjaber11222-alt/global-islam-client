function Paragraph({ children, dir = "rtl" }) {
  return (
    <p
      dir={dir}
      className={`
        ${dir === "rtl" ? "font-sub" : "font-en"}
                px-4 
        mt-5
        text-gray-700
        text-[15px] sm:text-base md:text-lg
        leading-loose
        tracking-wide

        bg-white/60
        backdrop-blur-sm
        rounded-lg
      

        border border-gray-100
        shadow-sm

        transition-all duration-300
        hover:shadow-md hover:bg-white
      `}
    >
      {children}
    </p>
  );
}

export default Paragraph;
