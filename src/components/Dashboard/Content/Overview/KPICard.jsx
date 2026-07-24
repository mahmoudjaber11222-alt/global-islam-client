function KPICard({
  variant = "default",
  title = "",
  value = "",
  footer = "",
  trend = null, // { direction: "up" | "down", value: "12%" }
  icon = null, // React node
  progress = null, // 0-100 number
  compact = false // smaller padding
}) {
  // ── Creative light theme palettes ──
  const VARIANTS = {
    default: {
      cardBg: "#ffffff",
      cardBorder: "#e8e4df",
      cardShadow:
        "0 1px 3px rgba(60,50,40,0.04), 0 4px 16px rgba(60,50,40,0.06)",
      cardHoverShadow:
        "0 4px 12px rgba(60,50,40,0.08), 0 12px 32px rgba(60,50,40,0.10)",
      titleColor: "#7a7268",
      valueColor: "#2d2418",
      footerColor: "#9a9288",
      accent: "#c4956a",
      accentSoft: "rgba(196,149,106,0.12)",
      accentGradient:
        "linear-gradient(135deg, #c4956a 0%, #d4a574 50%, #b8885a 100%)",
      trendUp: "#5a9a5a",
      trendDown: "#c45c5c",
      progressTrack: "#ede8e0"
    },

    indigo: {
      cardBg: "#ffffff",
      cardBorder: "#e0e2f0",
      cardShadow:
        "0 1px 3px rgba(60,60,120,0.04), 0 4px 16px rgba(60,60,120,0.06)",
      cardHoverShadow:
        "0 4px 12px rgba(60,60,120,0.08), 0 12px 32px rgba(60,60,120,0.10)",
      titleColor: "#6b6f9a",
      valueColor: "#1a1d4a",
      footerColor: "#8a8eb0",
      accent: "#6366f1",
      accentSoft: "rgba(99,102,241,0.10)",
      accentGradient:
        "linear-gradient(135deg, #6366f1 0%, #818cf8 50%, #4f46e5 100%)",
      trendUp: "#10b981",
      trendDown: "#ef4444",
      progressTrack: "#e0e2f0"
    },

    emerald: {
      cardBg: "#f6faf7",
      cardBorder: "#d4e5d8",
      cardShadow:
        "0 1px 3px rgba(40,100,60,0.04), 0 4px 16px rgba(40,100,60,0.06)",
      cardHoverShadow:
        "0 4px 12px rgba(40,100,60,0.08), 0 12px 32px rgba(40,100,60,0.10)",
      titleColor: "#5a8a6a",
      valueColor: "#1a3a28",
      footerColor: "#7aaa8a",
      accent: "#2e9a5e",
      accentSoft: "rgba(46,154,94,0.12)",
      accentGradient:
        "linear-gradient(135deg, #2e9a5e 0%, #3db878 50%, #258a4a 100%)",
      trendUp: "#059669",
      trendDown: "#dc2626",
      progressTrack: "#d4e5d8"
    },

    rose: {
      cardBg: "#fdf6f6",
      cardBorder: "#f0d8d8",
      cardShadow:
        "0 1px 3px rgba(140,60,60,0.04), 0 4px 16px rgba(140,60,60,0.06)",
      cardHoverShadow:
        "0 4px 12px rgba(140,60,60,0.08), 0 12px 32px rgba(140,60,60,0.10)",
      titleColor: "#9a6a6a",
      valueColor: "#3a1a1a",
      footerColor: "#ba8a8a",
      accent: "#d45c5c",
      accentSoft: "rgba(212,92,92,0.12)",
      accentGradient:
        "linear-gradient(135deg, #d45c5c 0%, #e87878 50%, #c44444 100%)",
      trendUp: "#059669",
      trendDown: "#dc2626",
      progressTrack: "#f0d8d8"
    },

    amber: {
      cardBg: "#fdfaf5",
      cardBorder: "#f0e4d0",
      cardShadow:
        "0 1px 3px rgba(160,120,40,0.04), 0 4px 16px rgba(160,120,40,0.06)",
      cardHoverShadow:
        "0 4px 12px rgba(160,120,40,0.08), 0 12px 32px rgba(160,120,40,0.10)",
      titleColor: "#9a7a4a",
      valueColor: "#3a2a0a",
      footerColor: "#ba9a6a",
      accent: "#d4a853",
      accentSoft: "rgba(212,168,83,0.12)",
      accentGradient:
        "linear-gradient(135deg, #d4a853 0%, #e8c070 50%, #c49840 100%)",
      trendUp: "#059669",
      trendDown: "#dc2626",
      progressTrack: "#f0e4d0"
    },

    ocean: {
      cardBg: "#f5f8fb",
      cardBorder: "#d0dce8",
      cardShadow:
        "0 1px 3px rgba(40,80,120,0.04), 0 4px 16px rgba(40,80,120,0.06)",
      cardHoverShadow:
        "0 4px 12px rgba(40,80,120,0.08), 0 12px 32px rgba(40,80,120,0.10)",
      titleColor: "#5a7a9a",
      valueColor: "#0a1a2a",
      footerColor: "#7a9aba",
      accent: "#3a8fc4",
      accentSoft: "rgba(58,143,196,0.12)",
      accentGradient:
        "linear-gradient(135deg, #3a8fc4 0%, #5aa8d8 50%, #2a78a8 100%)",
      trendUp: "#059669",
      trendDown: "#dc2626",
      progressTrack: "#d0dce8"
    },

    slate: {
      cardBg: "#f8f9fa",
      cardBorder: "#e2e4e8",
      cardShadow:
        "0 1px 3px rgba(60,70,80,0.04), 0 4px 16px rgba(60,70,80,0.06)",
      cardHoverShadow:
        "0 4px 12px rgba(60,70,80,0.08), 0 12px 32px rgba(60,70,80,0.10)",
      titleColor: "#6a7280",
      valueColor: "#1a202c",
      footerColor: "#8a92a0",
      accent: "#4a5568",
      accentSoft: "rgba(74,85,104,0.10)",
      accentGradient:
        "linear-gradient(135deg, #4a5568 0%, #6a7280 50%, #3a4454 100%)",
      trendUp: "#059669",
      trendDown: "#dc2626",
      progressTrack: "#e2e4e8"
    },

    // Modern gradient card — accent fills the card
    gradient: {
      cardBg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      cardBorder: "transparent",
      cardShadow: "0 4px 20px rgba(102,126,234,0.25)",
      cardHoverShadow: "0 8px 32px rgba(102,126,234,0.35)",
      titleColor: "rgba(255,255,255,0.75)",
      valueColor: "#ffffff",
      footerColor: "rgba(255,255,255,0.65)",
      accent: "#ffffff",
      accentSoft: "rgba(255,255,255,0.20)",
      accentGradient:
        "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%)",
      trendUp: "#86efac",
      trendDown: "#fca5a5",
      progressTrack: "rgba(255,255,255,0.2)"
    }
  };

  const v = VARIANTS[variant] || VARIANTS.default;
  const isGradient = variant === "gradient";

  return (
    <div
      dir="ltr"
      className={`
        relative w-full h-full
        flex flex-col justify-between
        rounded-2xl
        overflow-hidden
        transition-all duration-300 ease-out
        ${compact ? "px-4 py-3" : "px-5 py-4 sm:px-6 sm:py-5"}
      `}
      style={{
        background: v.cardBg,
        border: `1px solid ${v.cardBorder}`,
        boxShadow: v.cardShadow
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = v.cardHoverShadow;
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = v.cardShadow;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: v.accentGradient }}
      />

      {/* Optional progress bar below accent */}
      {progress !== null && (
        <div
          className="absolute top-1 left-0 right-0 h-0.5"
          style={{ backgroundColor: v.progressTrack }}
        >
          <div
            className="h-full transition-all duration-700 ease-out"
            style={{
              width: `${Math.min(100, Math.max(0, progress))}%`,
              background: v.accentGradient
            }}
          />
        </div>
      )}

      {/* Header row: icon + trend */}
      <div className="flex items-center justify-between mb-3">
        {icon && (
          <div
            className={`
              flex items-center justify-center rounded-xl
              ${compact ? "w-8 h-8" : "w-10 h-10"}
            `}
            style={{ backgroundColor: v.accentSoft }}
          >
            <span style={{ color: v.accent }}>{icon}</span>
          </div>
        )}

        {trend && (
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
            style={{
              backgroundColor:
                trend.direction === "up"
                  ? `${v.trendUp}15`
                  : `${v.trendDown}15`,
              color: trend.direction === "up" ? v.trendUp : v.trendDown
            }}
          >
            <span>{trend.direction === "up" ? "↑" : "↓"}</span>
            <span>{trend.value}</span>
          </div>
        )}
      </div>

      {/* Title */}
      <p
        className={`
          font-medium tracking-wide
          ${compact ? "text-[11px]" : "text-xs sm:text-sm"}
        `}
        style={{ color: v.titleColor }}
      >
        {title}
      </p>

      {/* Value */}
      <div
        className={`
          mt-1
          font-bold tracking-tight leading-none
          ${compact ? "text-xl" : "text-2xl sm:text-3xl md:text-4xl"}
        `}
        style={{ color: v.valueColor }}
      >
        {value}
      </div>

      {/* Footer */}
      {footer && (
        <p
          className={`
            mt-2
            leading-relaxed
            ${compact ? "text-[11px]" : "text-xs sm:text-sm"}
          `}
          style={{ color: v.footerColor }}
        >
          {footer}
        </p>
      )}

      {/* Decorative corner glow for gradient variant */}
      {isGradient && (
        <div
          className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full blur-3xl pointer-events-none"
          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
        />
      )}
    </div>
  );
}

export default KPICard;
