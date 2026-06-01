import { useEffect, useRef, useState } from "react";
import { HiOutlineUserCircle } from "react-icons/hi2";

export default function AudioWrapper({
  children,
  reciters = [],
  value,
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const [internalSelected, setInternalSelected] = useState(reciters[0]);

  const ref = useRef(null);

  const selected = value ?? internalSelected;

  // close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (reciter) => {
    if (onChange) onChange(reciter);
    else setInternalSelected(reciter);

    setOpen(false);
  };

  return (
    <div
      className="
        fixed bottom-0 left-0 z-50
        w-full
        border-t border-gray-800/80
        bg-black/95 backdrop-blur-md
        shadow-[0_-8px_30px_rgba(0,0,0,0.35)]
        animate-in slide-in-from-bottom-4 fade-in
        duration-500 ease-out
      "
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 h-20">
        {/* LEFT: Reciter dropdown */}
        <div className="relative" ref={ref}>
          {/* Icon button */}
          <button
            onClick={() => setOpen((p) => !p)}
            className="
              flex items-center justify-center
              h-10 w-10
              rounded-full
              bg-gray-900 text-gray-300
              hover:bg-gray-800 hover:text-white
              transition-all duration-300
              active:scale-90
            "
          >
            <HiOutlineUserCircle className="text-[20px]" />
          </button>

          {/* Dropdown */}
          <div
            className={`
              absolute bottom-12 left-0
              w-56
              rounded-xl
              border border-gray-800
              bg-black/95 backdrop-blur-md
              shadow-lg overflow-auto

              transition-all duration-200 origin-bottom
              ${
                open
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95 pointer-events-none"
              }
            `}
          >
            {reciters.map((r) => {
              const id = r.id;

              return (
                <button
                  key={id}
                  onClick={() => handleSelect(r)}
                  className="
                    w-full text-left px-4 py-2
                    text-sm text-gray-300
                    hover:bg-gray-900 hover:text-white
                    transition
                  "
                >
                  {r.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER / RIGHT */}
        {children}
      </div>
    </div>
  );
}
