/**
 * DashboardSection Component
 *
 * A reusable layout wrapper for dashboard blocks.
 * Provides a consistent structure with:
 * - Title & subtitle
 * - Optional CTA button (only clickable if onClick exists)
 * - Flexible content area
 */

function DashboardSection({
  title = "",
  subtitle = "",
  ctaButton = { onClick: null, text: "" },
  theme = "primary",
  children
}) {
  const THEMES = {
    white: {
      container: "bg-white border border-gray-200 shadow-sm",
      title: "text-gray-900",
      subtitle: "text-gray-500"
    },

    dark: {
      container: "bg-gray-900 border border-gray-800 shadow-md",
      title: "text-gray-100",
      subtitle: "text-gray-400"
    },

    muted: {
      container: "bg-gray-50 border border-gray-200",
      title: "text-gray-800",
      subtitle: "text-gray-600"
    },

    primary: {
      container: "bg-blue-50 border border-blue-100",
      title: "text-blue-900",
      subtitle: "text-blue-600"
    },

    gradient: {
      container:
        "bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg",
      title: "text-white",
      subtitle: "text-white/80"
    },

    glass: {
      container:
        "bg-white/10 backdrop-blur-md border border-white/20 text-white",
      title: "text-white",
      subtitle: "text-white/70"
    },

    custom: {
      container: "",
      title: "",
      subtitle: ""
    }
  };

  const t = THEMES[theme];

  const hasCTA = ctaButton?.text && ctaButton?.onClick;

  return (
    <section
      className={`
        w-full rounded-2xl p-4 sm:p-5
        flex flex-col gap-5
        transition-all duration-300
        ${t.container}
      `}
    >
      {/* HEADER */}
      <div
        className="
          grid grid-cols-1 sm:grid-cols-2
          gap-3 items-center
        "
      >
        {/* TITLE */}
        <div className="flex flex-col gap-1">
          {title && (
            <h2
              className={`
                text-lg sm:text-xl md:text-2xl
                font-semibold tracking-tight
                ${t.title}
              `}
            >
              {title}
            </h2>
          )}

          {subtitle && (
            <p className={`text-sm sm:text-base ${t.subtitle}`}>{subtitle}</p>
          )}
        </div>

        {/* CTA */}
        {ctaButton?.text &&
          (hasCTA ? (
            <button
              onClick={ctaButton.onClick}
              className="
                group
                inline-flex items-center justify-center
                sm:justify-self-end justify-self-start
                gap-2

                px-4 py-2
                rounded-xl

                bg-white/80 hover:bg-white
                border border-gray-200

                text-sm font-medium text-gray-700
                shadow-sm hover:shadow-md

                transition-all duration-200
                cursor-pointer
              "
            >
              <span>{ctaButton.text}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </button>
          ) : (
            <div
              className="
                inline-flex items-center justify-center
                sm:justify-self-end justify-self-start

                px-4 py-2
                rounded-xl

                bg-gray-100/80
                border border-gray-200

                text-sm font-medium text-gray-500
                select-none
              "
            >
              {ctaButton.text}
            </div>
          ))}
      </div>

      {/* CONTENT */}
      <div className="w-full h-full">{children}</div>
    </section>
  );
}

export default DashboardSection;
