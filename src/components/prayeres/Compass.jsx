function Compass({ rotation }) {
  return (
    <div className="w-full flex items-center justify-center px-4 py-10">
      <div
        className="
          relative
          lg:w-72 lg:h-72
          md:w-65 md:h-65
          w-55 h-55
          rounded-full
          bg-white/80
          backdrop-blur-2xl
          border border-white/40
          shadow-[0_15px_50px_rgba(0,0,0,0.12)]
          flex items-center justify-center
          overflow-hidden
        "
      >
        {/* outer ring */}
        <div className="absolute inset-5 rounded-full border border-neutral-200/70" />

        {/* compass labels */}
        <div className="absolute inset-0 text-sm sm:text-base">
          <span className="absolute top-5 left-1/2 -translate-x-1/2 text-red-500 font-bold">
            N
          </span>
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-neutral-500 font-medium">
            S
          </span>
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-500 font-medium">
            W
          </span>
          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-500 font-medium">
            E
          </span>
        </div>

        {/* center dot */}
        <div className="absolute w-3.5 h-3.5 rounded-full bg-neutral-800 shadow-md z-20" />

        {/* qibla arrow */}
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            transition-transform duration-400 ease-out
            will-change-transform
          "
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div className="relative flex flex-col items-center -translate-y-14">
            {/* arrow */}
            <div
              className="
                w-0 h-0
                border-l-[12px] border-l-transparent
                border-r-[12px] border-r-transparent
                border-b-[80px]
                border-b-emerald-600
                drop-shadow-md
              "
            />

            {/* glow */}
            <div
              className="
                absolute top-10
                w-10 h-10
                bg-emerald-400/30
                blur-2xl
                rounded-full
              "
            />
          </div>
        </div>

        {/* inner ring */}
        <div className="absolute w-24 h-24 rounded-full border border-neutral-200/70" />
      </div>
    </div>
  );
}

export default Compass;
