import { useEffect, useRef } from "react";
import useLanguage from "../../hooks/useLanguage";

function ItemsContainer({ children }) {
  const { selectedLanguage } = useLanguage();

  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const absoluteTop = window.scrollY + rect.top - 120;

    const offset = 12;

    window.scrollTo({
      top: absoluteTop - offset,
      behavior: "smooth",
    });
  }, [children]);

  return (
    <div
      ref={containerRef}
      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
      className="
        relative
        w-full
        mx-auto

        flex flex-col
        gap-5 sm:gap-6

        px-1 sm:px-2
        py-2

        animate-fadeIn
      "
    >
      {/* subtle top blur line */}
      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2

          w-2/3
          h-[1px]

        "
      />

      {/* floating background glow */}
      <div
        className="
          absolute
          inset-0
          -z-10


          pointer-events-none
        "
      />

      {/* stagger wrapper */}
      <div
        className="
          flex
          flex-col
          gap-5 sm:gap-6
        "
      >
        {children}
      </div>
    </div>
  );
}

export default ItemsContainer;
