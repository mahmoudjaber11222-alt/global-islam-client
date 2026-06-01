import { useRef, useState } from "react";

export default function ScrollContainer({ children }) {
  const ref = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = () => {
    const el = ref.current;
    if (!el) return;

    setShowLeft(el.scrollLeft > 5);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  return (
    <div className="relative">
      {/* left shadow */}
      <div
        className={`
          pointer-events-none absolute left-0 top-0 h-full w-8
         
          transition-opacity duration-300
          ${showLeft ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* right shadow */}
      <div
        className={`
          pointer-events-none absolute right-0 top-0 h-full w-8
          bg-gradient-to-l from-white to-transparent
          transition-opacity duration-300
          ${showRight ? "opacity-100" : "opacity-0"}
        `}
      />

      <div
        ref={ref}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide rounded-full px-2"
      >
        {children}
      </div>
    </div>
  );
}
