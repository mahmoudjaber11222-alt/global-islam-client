import Card from "../../../common/Card/Card";

function KPICard({
  theme = "white",
  title = "",
  value = "",
  footer = "",
  custom = { title: "", value: "", footer: "", accent: "" }
}) {
  const THEMES = {
    white: {
      title: "text-gray-500",
      value: "text-gray-900",
      footer: "text-gray-400",
      accent: "from-blue-500 to-purple-500"
    },

    dark: {
      title: "text-gray-400",
      value: "text-white",
      footer: "text-gray-500",
      accent: "from-blue-400 to-purple-400"
    },

    muted: {
      title: "text-gray-600",
      value: "text-gray-800",
      footer: "text-gray-500",
      accent: "from-gray-400 to-gray-600"
    },

    /* 🔵 Primary (dashboard default) */
    primary: {
      title: "text-blue-500",
      value: "text-blue-900",
      footer: "text-blue-400",
      accent: "from-blue-500 to-indigo-500"
    },

    /* 🟢 Success */
    success: {
      title: "text-green-600",
      value: "text-green-900",
      footer: "text-green-500",
      accent: "from-green-500 to-emerald-500"
    },

    /* 🔴 Danger / Error */
    danger: {
      title: "text-red-600",
      value: "text-red-900",
      footer: "text-red-500",
      accent: "from-red-500 to-rose-500"
    },

    /* 🟡 Warning */
    warning: {
      title: "text-yellow-600",
      value: "text-yellow-900",
      footer: "text-yellow-500",
      accent: "from-yellow-400 to-orange-500"
    },

    /* 🟣 Info */
    info: {
      title: "text-cyan-600",
      value: "text-cyan-900",
      footer: "text-cyan-500",
      accent: "from-cyan-400 to-blue-500"
    },

    /* 🌈 Gradient (modern dashboards) */
    gradient: {
      title: "text-white/80",
      value: "text-white",
      footer: "text-white/70",
      accent: "from-pink-500 via-purple-500 to-indigo-500"
    },

    /* 🧊 Glass (modern UI) */
    glass: {
      title: "text-white/70",
      value: "text-white",
      footer: "text-white/60",
      accent: "from-white/30 to-white/10"
    },

    custom: {
      ...custom
    }
  };

  const t = THEMES[theme];

  return (
    <Card theme={theme}>
      <div
        dir="ltr"
        className={`
          relative w-full h-full
          flex flex-col justify-between
          px-4 py-3 sm:px-5 sm:py-4
        `}
      >
        {/* 🔹 Accent line */}
        <div
          className={`
            absolute top-0 right-0 w-3 h-full
            bg-gradient-to-r ${t.accent}
            rounded-t-2xl
          `}
        />

        {/* 🔸 Title */}
        <p
          className={`
            text-xs sm:text-sm
            font-medium tracking-wide
            ${t.title}
          `}
        >
          {title}
        </p>

        {/* 🔥 Value (main focus) */}
        <div
          className={`
            mt-2
            text-2xl sm:text-3xl md:text-4xl
            font-bold tracking-tight
            leading-none
            ${t.value}
          `}
        >
          {value}
        </div>

        {/* 📉 Footer */}
        {footer && (
          <p
            className={`
              mt-2
              text-xs sm:text-sm
              leading-relaxed
              ${t.footer}
            `}
          >
            {footer}
          </p>
        )}
      </div>
    </Card>
  );
}

export default KPICard;
