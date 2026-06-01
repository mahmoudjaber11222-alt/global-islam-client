import { CiWarning } from "react-icons/ci";

const THEMES = {
  rose: {
    item: `
      bg-white/70 border border-rose-100
      hover:bg-rose-50 hover:border-rose-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  amber: {
    item: `
      bg-white/70 border border-amber-100
      hover:bg-amber-50 hover:border-amber-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  violet: {
    item: `
      bg-white/70 border border-violet-100
      hover:bg-violet-50 hover:border-violet-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  teal: {
    item: `
      bg-white/70 border border-teal-100
      hover:bg-teal-50 hover:border-teal-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  indigo: {
    item: `
      bg-white/70 border border-indigo-100
      hover:bg-indigo-50 hover:border-indigo-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  lime: {
    item: `
      bg-white/70 border border-lime-100
      hover:bg-lime-50 hover:border-lime-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  sunset: {
    item: `
      bg-white/70 border border-orange-100
      hover:bg-orange-50 hover:border-orange-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  midnight: {
    item: `
      bg-gray-900 border border-gray-700 text-white
      hover:bg-gray-800 hover:border-gray-500
      hover:shadow-md hover:-translate-y-1
    `
  },

  slate: {
    item: `
      bg-slate-100 border border-slate-200
      hover:bg-slate-200 hover:border-slate-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  ocean: {
    item: `
      bg-cyan-50 border border-cyan-100
      hover:bg-cyan-100 hover:border-cyan-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  emerald: {
    item: `
      bg-emerald-50 border border-emerald-100
      hover:bg-emerald-100 hover:border-emerald-300
      hover:shadow-md hover:-translate-y-1
    `
  }
};

function CI({
  item = {
    name: "Supplication Upon Waking",
    theme: "sunset",
    icon: CiWarning
  },
  handleSelect = () => "",
  _key = "",
  active = false
}) {
  return (
    <div
      onClick={() => handleSelect(_key)}
      className={`
        group
        relative

        cursor-pointer

        transition-all duration-500

        ${active ? "scale-[1.02]" : ""}
      `}
    >
      {/* glow background */}
      <div
        className={`
          absolute inset-0
          rounded-3xl
          blur-2xl
          opacity-0
          group-hover:opacity-100
          transition duration-500

          ${active ? "bg-amber-400/20" : "bg-white/5"}
        `}
      />

      {/* mobile horizontal scroll */}
      <div
        className="
          md:hidden
          flex gap-4
          overflow-x-auto
          scrollbar-hide
          snap-x snap-mandatory
          pb-2
        "
      >
        <button
          className={`
            snap-start
            min-w-[140px]

            relative
            overflow-hidden

            rounded-3xl

            p-5

            flex flex-col items-center gap-3

            border

            backdrop-blur-xl

            transition-all duration-500

            hover:-translate-y-1

            ${
              active
                ? `
                  bg-amber-400/10
                  border-amber-300/30
                  shadow-[0_0_40px_rgba(251,191,36,0.25)]
                `
                : `
                  bg-white/5
                  border-white/10
                  hover:border-white/20
                `
            }
            ${THEMES[item.theme]?.item}
          `}
        >
          {/* shimmer */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[120%] group-hover:translate-x-[120%] transition duration-1000" />

          {/* icon */}
          <div
            className={`
              w-14 h-14
              rounded-2xl
              flex items-center justify-center

              bg-white/10
              border border-white/10

              ${active ? "animate-pulse" : ""}
            `}
          >
            <item.icon className="text-3xl text-white" />
          </div>

          <h3 className="text-xs font-medium text-white/90 leading-snug">
            {item.name}
          </h3>
        </button>
      </div>

      {/* desktop grid */}
      <div
        className="
          hidden md:grid
          grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
          gap-5
        "
      >
        <button
          className={`
            group/card
            relative
            overflow-hidden

            rounded-3xl

            p-6

            flex flex-col items-center gap-4

            border

            backdrop-blur-xl

            transition-all duration-500

            hover:-translate-y-2
            hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]

            ${
              active
                ? `
                  bg-amber-400/10
                  border-amber-300/30
                  shadow-[0_0_50px_rgba(251,191,36,0.25)]
                `
                : `
                  bg-white/5
                  border-white/10
                  hover:border-white/20
                `
            }

            ${THEMES[item.theme]?.item}
          `}
        >
          {/* animated shine */}
          <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.12),transparent)] -translate-x-[130%] group-hover/card:translate-x-[130%] transition duration-1000" />

          {/* icon container */}
          <div
            className={`
              relative

              w-16 h-16

              rounded-2xl

              flex items-center justify-center

              bg-white/10
              border border-white/10

              transition-all duration-500

              group-hover/card:scale-110
              group-hover/card:rotate-3

              ${active ? "animate-pulse" : ""}
            `}
          >
            <item.icon className="text-4xl text-white drop-shadow-lg" />
          </div>

          {/* text */}
          <h3 className="text-sm font-medium text-white/90 text-center leading-snug">
            {item.name}
          </h3>

          {/* bottom indicator */}
          <div
            className={`
              h-[2px]
              w-0
              rounded-full

              transition-all duration-500

              group-hover/card:w-1/2

              ${active ? "w-2/3 bg-amber-400" : "bg-white/30"}
            `}
          />
        </button>
      </div>
    </div>
  );
}
export default CI;
