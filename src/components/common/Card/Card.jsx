import { useTheme } from "../../../context/ThemeProvider";

function Card({
  dir,
  title,
  description,
  image,
  children,
  footer,
  className = ""
}) {
  const { colors, isDark } = useTheme();

  return (
    <div
      dir={dir}
      className={`group cursor-pointer relative w-full overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-1 ${className}`}
      style={{
        backgroundColor: colors.surface,
        border: isDark ? `${colors.border}30` : `${colors.border}50`,
        color: colors.primary
      }}
    >
      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${colors.success}05, transparent, ${colors.accent}08)`
        }}
      />

      {/* Top glow */}
      <div
        className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"
        style={{ backgroundColor: `${colors.accent}10` }}
      />

      {/* Image */}
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 p-4 sm:p-5">
        {title && (
          <h3
            className="text-lg sm:text-xl font-semibold mb-2 transition-colors duration-300"
            style={{ color: colors.primary }}
          >
            {title}
          </h3>
        )}

        {description && (
          <p
            className="text-sm sm:text-base leading-7"
            style={{ color: colors.secondary }}
          >
            {description}
          </p>
        )}

        {children && <div className="mt-4">{children}</div>}

        {footer && (
          <div
            className="mt-5 pt-4"
            style={{
              borderTop: isDark ? `${colors.border}30` : `${colors.border}50`
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Card;
