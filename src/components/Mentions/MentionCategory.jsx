const themes = {
  blue: `
    bg-gradient-to-r from-blue-500 to-indigo-600
    text-white
    hover:from-blue-500 hover:to-indigo-600
    shadow-blue-500/20
  `,

  green: `
    bg-gradient-to-r from-emerald-500 to-teal-600
    text-white
    hover:from-emerald-500 hover:to-teal-600
    shadow-emerald-500/20
  `,

  purple: `
    bg-gradient-to-r from-purple-500 to-pink-500
    text-white
    hover:from-purple-500 hover:to-pink-500
    shadow-purple-500/20
  `,

  sunset: `
    bg-gradient-to-r from-orange-500 to-red-500
    text-white
    hover:from-orange-500 hover:to-red-500
    shadow-orange-500/20
  `,

  neon: `
    bg-gradient-to-r from-cyan-500 to-blue-600
    text-white
    shadow-cyan-400/30
  `,

  dark: `
    bg-gradient-to-r from-gray-800 to-black
    text-white
    shadow-black/30
  `,

  glass: `
    bg-white/10 backdrop-blur-md border border-white/20
    text-white
    hover:bg-white/10
    shadow-white/10
  `,

  pink: `
    bg-gradient-to-r from-pink-500 to-rose-500
    text-white
    shadow-pink-500/20
  `,

  sky: `
    bg-gradient-to-r from-sky-400 to-blue-500
    text-white
    shadow-sky-400/20
  `,

  ocean: `
    bg-gradient-to-r from-teal-400 to-cyan-500
    text-white
    shadow-teal-400/20
  `,

  lime: `
    bg-gradient-to-r from-lime-400 to-green-500
    text-black
    shadow-lime-400/20
  `,

  amber: `
    bg-gradient-to-r from-amber-400 to-orange-500
    text-black
    shadow-amber-400/20
  `,

  rose: `
    bg-gradient-to-r from-rose-400 to-pink-600
    text-white
    shadow-rose-400/20
  `,

  violet: `
    bg-gradient-to-r from-violet-500 to-purple-700
    text-white
    shadow-violet-500/20
  `,

  indigo: `
    bg-gradient-to-r from-indigo-500 to-blue-700
    text-white
    shadow-indigo-500/20
  `,

  slate: `
    bg-gradient-to-r from-slate-700 to-gray-900
    text-white
    shadow-slate-500/20
  `,

  graphite: `
    bg-gradient-to-r from-zinc-700 to-neutral-900
    text-white
    shadow-zinc-500/20
  `,

  mint: `
    bg-gradient-to-r from-green-300 to-emerald-400
    text-black
    shadow-green-300/20
  `,

  fire: `
    bg-gradient-to-r from-red-500 to-yellow-500
    text-black
    shadow-red-400/20
  `,

  aurora: `
    bg-gradient-to-r from-green-400 via-cyan-500 to-blue-600
    text-white
    shadow-cyan-500/30
  `,
};

function MentionCategory({ name, icon: Icon, theme = "blue", onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer
        group
        relative

        w-full

        flex items-center justify-between
        gap-4

        px-5 sm:px-6
        py-4

        rounded-2xl

        border border-white/10

        backdrop-blur-md

        overflow-hidden

        transition-colors duration-200

        shadow-lg

        active:opacity-90

        ${themes[theme]}
      `}
    >
      {/* SOFT HOVER OVERLAY */}
      <div
        className="
          absolute inset-0

          opacity-0
          group-hover:opacity-100

          transition-opacity duration-200

          bg-white/[0.06]

          pointer-events-none
        "
      />

      {/* TOP LIGHT BORDER */}
      <div
        className="
          absolute
          top-0 left-0 right-0

          h-px

          bg-white/0
          group-hover:bg-white/20

          transition-colors duration-200
        "
      />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center gap-4 w-full min-w-0">
        {/* ICON */}
        <div
          className="
            flex items-center justify-center

            w-12 h-12

            rounded-2xl

            bg-white/15
            border border-white/10

            shadow-inner

            transition-colors duration-200

            group-hover:bg-white/20

            flex-shrink-0
          "
        >
          <Icon
            className="
              text-2xl sm:text-3xl

              transition-opacity duration-200

              group-hover:opacity-90
            "
          />
        </div>

        {/* TEXT */}
        <div className="flex flex-col min-w-0 flex-1">
          <span
            className="
              text-sm sm:text-base lg:text-[15px]
              font-semibold
              tracking-wide

              whitespace-normal
              break-words

              transition-opacity duration-200

              group-hover:opacity-95
            "
          >
            {name}
          </span>

          {/* HOVER LINE */}
          <div
            className="
              mt-1
              h-[2px]

              w-10
              group-hover:w-16

              rounded-full

              bg-white/50
              group-hover:bg-white/80

              transition-all duration-200
            "
          />
        </div>
      </div>

      {/* STATUS DOT */}
      <div
        className="
          relative z-10

          w-2.5 h-2.5
          rounded-full

          bg-white/70
          group-hover:bg-white

          transition-colors duration-200

          flex-shrink-0
        "
      />
    </div>
  );
}

export default MentionCategory;
