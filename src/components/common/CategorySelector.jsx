import CategoryItem from "./CategoryItem";

// const THEMES = {
//   emerald: {
//     base: " border-gray-200",
//     item: "bg-white/70 border-gray-200 hover:border-emerald-400 hover:shadow-sm",
//     active: "bg-emerald-600 text-white border-emerald-600",
//     radio: "border-emerald-600",
//     dot: "bg-white/70"
//   },

//   slate: {
//     base: "bg-slate-50 border-slate-200",
//     item: "bg-slate-50 border-slate-200 hover:border-slate-600",
//     active: "bg-slate-900 text-white border-slate-900",
//     radio: "border-slate-900",
//     dot: "bg-white/70"
//   },

//   ocean: {
//     base: " border-blue-100",
//     item: " border-blue-200 hover:border-blue-500",
//     active: "bg-blue-600 text-white border-blue-600",
//     radio: "border-blue-600",
//     dot: "bg-white/70"
//   }
// };
const THEMES = {
  emerald: {
    base: `
      bg-gradient-to-br from-emerald-50 via-white to-emerald-100/60
      border border-emerald-100 backdrop-blur-md shadow-sm
    `,
    item: `
      bg-white/70 border border-emerald-100
      hover:bg-emerald-50/80 hover:border-emerald-300
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-emerald-500 to-emerald-600
      text-white border-emerald-500
      shadow-md shadow-emerald-500/20
      scale-[1.02]
    `,
    radio: `border-emerald-500 ring-emerald-400/40`,
    dot: `bg-white`
  },

  slate: {
    base: `
      bg-gradient-to-br from-slate-100 via-white to-slate-200/60
      border border-slate-200 backdrop-blur-sm
    `,
    item: `
      bg-white/80 border border-slate-200
      hover:bg-slate-100/80 hover:border-slate-400
      hover:shadow-sm hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-slate-700 to-slate-800
      text-white border-slate-700
      shadow-md shadow-slate-800/20
    `,
    radio: `border-slate-700 ring-slate-500/30`,
    dot: `bg-white`
  },

  ocean: {
    base: `
      bg-gradient-to-br from-blue-50 via-white to-cyan-100/60
      border border-blue-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-blue-100
      hover:bg-blue-50/80 hover:border-blue-400
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-blue-500 to-cyan-500
      text-white border-blue-500
      shadow-md shadow-blue-500/20
    `,
    radio: `border-blue-500 ring-blue-400/40`,
    dot: `bg-white`
  },

  // ✨ NEW THEMES

  sunset: {
    base: `
      bg-gradient-to-br from-orange-50 via-white to-red-100/60
      border border-orange-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-orange-100
      hover:bg-orange-50/80 hover:border-orange-400
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-orange-500 to-red-500
      text-white border-orange-500
      shadow-md shadow-orange-500/20
    `,
    radio: `border-orange-500 ring-orange-400/40`,
    dot: `bg-white`
  },

  indigo: {
    base: `
      bg-gradient-to-br from-indigo-50 via-white to-indigo-100/60
      border border-indigo-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-indigo-100
      hover:bg-indigo-50/80 hover:border-indigo-400
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-indigo-500 to-indigo-600
      text-white border-indigo-500
      shadow-md shadow-indigo-500/20
    `,
    radio: `border-indigo-500 ring-indigo-400/40`,
    dot: `bg-white`
  },

  violet: {
    base: `
      bg-gradient-to-br from-violet-50 via-white to-purple-100/60
      border border-violet-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-violet-100
      hover:bg-violet-50/80 hover:border-violet-400
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-violet-500 to-purple-600
      text-white border-violet-500
      shadow-md shadow-violet-500/20
    `,
    radio: `border-violet-500 ring-violet-400/40`,
    dot: `bg-white`
  },

  teal: {
    base: `
      bg-gradient-to-br from-teal-50 via-white to-cyan-100/60
      border border-teal-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-teal-100
      hover:bg-teal-50/80 hover:border-teal-400
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-teal-500 to-cyan-500
      text-white border-teal-500
      shadow-md shadow-teal-500/20
    `,
    radio: `border-teal-500 ring-teal-400/40`,
    dot: `bg-white`
  },

  amber: {
    base: `
      bg-gradient-to-br from-amber-50 via-white to-yellow-100/60
      border border-amber-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-amber-100
      hover:bg-amber-50/80 hover:border-amber-400
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-amber-500 to-yellow-500
      text-white border-amber-500
      shadow-md shadow-amber-500/20
    `,
    radio: `border-amber-500 ring-amber-400/40`,
    dot: `bg-white`
  },

  midnight: {
    base: `
      bg-gradient-to-br from-gray-900 via-gray-800 to-black
      border border-gray-700 backdrop-blur-md
    `,
    item: `
      bg-gray-800/80 border border-gray-700 text-gray-100
      hover:bg-gray-700 hover:border-gray-500
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-gray-700 to-black
      text-white border-black
      shadow-md shadow-black/30
    `,
    radio: `border-gray-300 ring-gray-400/30`,
    dot: `bg-white`
  }
};
export default function CategorySelector({
  theme = "emerald",
  onChange,
  selected,
  data = []
}) {
  const t = THEMES[theme] || THEMES.emerald;

  function handleSelect(key) {
    onChange?.(key);
  }

  return (
    <div className={`w-full  ${t.base} px-4 py-3`}>
      {/* Horizontal scroll container */}
      <div className="flex gap-4 flex-wrap">
        {data.map(({ label, key, icon }, i) => {
          const isActive = selected === key;

          return (
            <CategoryItem
              key={key}
              handleSelect={handleSelect}
              isActive={isActive}
              _key={key}
              label={label}
              theme={Object.keys(THEMES)[i % Object.keys(THEMES).length]}
              Icon={icon}
            />
          );
        })}
      </div>
    </div>
  );
}
