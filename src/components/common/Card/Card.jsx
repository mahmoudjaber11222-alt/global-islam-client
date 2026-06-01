function Card({
  dir,
  title,
  description,
  image,
  children,
  footer,
  className = ""
}) {
  return (
    <div
      dir={dir}
      className={`
        group
        cursor-pointer
        relative
        w-full
        overflow-hidden
        rounded-2xl
        border border-white/10
        text-black dark:text-white

        bg-gradient-to-br
        from-white
        via-gray-50
        to-gray-100

        dark:from-zinc-900
        dark:via-zinc-900
        dark:to-zinc-800

        shadow-sm
        hover:shadow-2xl

        transition-all duration-500 ease-out

        hover:-translate-y-1

        ${className}
      `}
    >
      {/* Animated gradient overlay */}
      <div
        className="
          absolute inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity duration-500

          bg-gradient-to-br
          from-emerald-500/5
          via-transparent
          to-teal-500/10
          pointer-events-none
        "
      />

      {/* Top glow */}
      <div
        className="
          absolute -top-20 left-1/2
          h-40 w-40
          -translate-x-1/2
          rounded-full
          bg-emerald-400/10
          blur-3xl
          opacity-0
          group-hover:opacity-100
          transition-all duration-700
        "
      />

      {/* Image */}
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="
              w-full h-full object-cover
              transition-transform duration-700
              group-hover:scale-105
            "
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 p-4 sm:p-5">
        {title && (
          <h3
            className="
              text-lg sm:text-xl
              font-semibold
              mb-2
              transition-colors duration-300
              group-hover:text-emerald-600
              dark:group-hover:text-emerald-400
            "
          >
            {title}
          </h3>
        )}

        {description && (
          <p
            className="
              text-sm sm:text-base
              text-gray-600 dark:text-gray-300
              leading-7
            "
          >
            {description}
          </p>
        )}

        {children && <div className="mt-4">{children}</div>}

        {footer && (
          <div
            className="
              mt-5 pt-4
              border-t border-gray-200/70
              dark:border-zinc-700/70
            "
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Card;
