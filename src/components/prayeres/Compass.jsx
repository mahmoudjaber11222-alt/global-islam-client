import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeProvider";
import useQibla from "../../hooks/useQibla";
import Button from "../common/Button";
import Loader from "../common/Loader";
import Toast from "../common/Toast";

export default function QiblaScreen() {
  const { colors } = useTheme();
  const {
    bearing,
    rotation,
    compassHeading,
    liveUserCoords,
    error,
    loading,
    enableCompassHandler
  } = useQibla();

  const [isAligned, setIsAligned] = useState(false);

  useEffect(() => {
    setIsAligned(rotation < 5 || rotation > 355);
  }, [rotation]);

  const directionText =
    rotation <= 180
      ? `${rotation.toFixed(1)}° right`
      : `${(360 - rotation).toFixed(1)}° left`;

  // ── Loading state ──
  if (loading && !liveUserCoords) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center"
        style={{ backgroundColor: colors.background }}
      >
        <div
          className="w-10 h-10 border-4 rounded-full animate-spin"
          style={{
            borderColor: colors.border,
            borderTopColor: colors.accent || colors.success
          }}
        />
        <p className="text-sm mt-4" style={{ color: colors.tertiary }}>
          Getting location...
        </p>
      </div>
    );
  }

  // ── Error state ──
  if (error) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: colors.background }}
      >
        <div className="text-4xl mb-4">⚠️</div>
        <p className="text-sm text-center" style={{ color: colors.error }}>
          {error}
        </p>
        <button
          onClick={enableCompassHandler}
          className="mt-6 rounded-xl px-6 py-3 text-sm font-semibold active:opacity-70 transition-opacity"
          style={{
            backgroundColor: colors.surface2,
            border: `1px solid ${colors.border2}`,
            color: colors.accent || colors.success
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.background }}
    >
      <style>{`
        @keyframes qiblaPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .qibla-pulse {
          animation: qiblaPulse 1.2s ease-in-out infinite;
        }
      `}</style>

      {/* ── Header ── */}
      <div className="px-6 pt-6 pb-2 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: colors.primary }}>
            Qibla Compass
          </h1>
          <p className="text-xs mt-1" style={{ color: colors.quaternary }}>
            {liveUserCoords
              ? `${liveUserCoords.latitude.toFixed(4)}, ${liveUserCoords.longitude.toFixed(4)}`
              : "Locating..."}
          </p>
        </div>
        <div className="text-right">
          <div
            className="inline-block px-3 py-1.5 rounded-lg text-[11px] font-bold"
            style={{
              backgroundColor: colors.surface3 || colors.surface2,
              border: `1px solid ${colors.border3 || colors.border}`,
              color: colors.accent || colors.success
            }}
          >
            {bearing ? `${bearing.toFixed(1)}°` : "--"}
          </div>
        </div>
      </div>

      {/* ── Compass ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div
          className={`relative rounded-full flex items-center justify-center ${
            isAligned ? "qibla-pulse" : ""
          }`}
          style={{
            width: 288,
            height: 288,
            backgroundColor: colors.surface,
            border: `2px solid ${colors.border}`,
            boxShadow: `0 20px 60px rgba(0,0,0,${colors.background?.includes("0,0,0") ? "0.4" : "0.08"})`
          }}
        >
          {/* Cardinal marks */}
          <span
            className="absolute top-4 left-1/2 -translate-x-1/2 text-sm font-bold"
            style={{ color: colors.accent || colors.success }}
          >
            N
          </span>
          <span
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm font-bold"
            style={{ color: colors.tertiary }}
          >
            S
          </span>
          <span
            className="absolute left-5 top-1/2 -translate-y-1/2 text-sm font-bold"
            style={{ color: colors.tertiary }}
          >
            W
          </span>
          <span
            className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-bold"
            style={{ color: colors.tertiary }}
          >
            E
          </span>

          {/* Degree ring ticks */}
          {[...Array(72)].map((_, i) => {
            const isMajor = i % 6 === 0;
            const isMedium = i % 3 === 0;
            return (
              <div
                key={i}
                className="absolute top-1/2 left-1/2"
                style={{
                  width: isMajor ? 2 : 1,
                  height: isMajor ? 14 : isMedium ? 8 : 4,
                  backgroundColor: isMajor
                    ? colors.quaternary
                    : colors.border2 || colors.border,
                  transform: `translate(-50%, -50%) rotate(${
                    i * 5
                  }deg) translateY(-130px)`
                }}
              />
            );
          })}

          {/* Qibla label on ring */}
          <div
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `translate(-50%, -50%) rotate(${bearing}deg) translateY(-142px)`
            }}
          >
            <span
              className="text-[9px] font-bold whitespace-nowrap block text-center"
              style={{
                color: colors.accent || colors.success,
                transform: `rotate(-${bearing}deg)`
              }}
            >
              QIBLA
            </span>
          </div>

          {/* Rotating Arrow (Needle) - NO transition for sensor data */}
          <div
            className="absolute top-1/2 left-1/2 z-20 will-change-transform"
            style={{
              transform: `translate(-50%, -50%) rotate(${rotation}deg)`
            }}
          >
            <div className="relative" style={{ width: 6, height: 112 }}>
              {/* Shaft */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  backgroundColor: colors.accent || colors.success
                }}
              />
              {/* Arrow head */}
              <div
                className="absolute -top-1 left-1/2 -translate-x-1/2"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: "12px solid transparent",
                  borderRight: "12px solid transparent",
                  borderBottom: `24px solid ${colors.accent || colors.success}`
                }}
              />
              {/* Arrow tail */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
                style={{
                  backgroundColor: colors.accent || colors.success
                }}
              />
            </div>
          </div>

          {/* Center hub */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-5 h-5 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: colors.background,
              border: `2px solid ${colors.accent || colors.success}`
            }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: colors.accent || colors.success
              }}
            />
          </div>

          {/* Alignment ring */}
          {isAligned && (
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                width: 256,
                height: 256,
                border: `2px solid ${colors.accent || colors.success}`,
                opacity: 0.3
              }}
            />
          )}
        </div>

        {/* ── Heading info ── */}
        <div className="mt-8 flex flex-col items-center min-h-[80px]">
          {isAligned ? (
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                backgroundColor: colors.surface3 || colors.surface2,
                border: `1px solid ${colors.accent || colors.success}`
              }}
            >
              <span className="text-lg">✓</span>
              <span
                className="text-sm font-bold"
                style={{ color: colors.accent || colors.success }}
              >
                Aligned with Qibla
              </span>
            </div>
          ) : (
            <div className="text-center">
              <p
                className="text-xs uppercase tracking-widest mb-1"
                style={{ color: colors.quaternary }}
              >
                Turn {directionText}
              </p>
              <p
                className="text-3xl font-light"
                style={{ color: colors.secondary }}
              >
                {compassHeading ? compassHeading.toFixed(1) : "--"}°
              </p>
              <p className="text-xs mt-1" style={{ color: colors.quaternary }}>
                Device heading
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── Status bar ── */}
      <div className="px-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: liveUserCoords ? colors.success : colors.error
              }}
            />
            <span className="text-xs" style={{ color: colors.tertiary }}>
              {liveUserCoords ? "Compass active" : "Compass offline"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: liveUserCoords ? colors.success : colors.error
              }}
            />
            <span className="text-xs" style={{ color: colors.tertiary }}>
              {liveUserCoords ? "GPS tracking" : "GPS offline"}
            </span>
          </div>
        </div>

        {/* Hint card */}
        <div
          className="rounded-xl p-4 flex items-center gap-3"
          style={{
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`
          }}
        >
          <span className="text-xl">{isAligned ? "✓" : "🧭"}</span>
          <p
            className="text-xs leading-5 flex-1"
            style={{ color: colors.tertiary }}
          >
            {isAligned
              ? "You are facing the Qibla. Hold steady for accurate prayer direction."
              : "Hold your device flat and rotate until the arrow points to Qibla."}
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-4">
          <Button
            theme="success"
            size="lg"
            fullWidth
            onClick={enableCompassHandler}
            disabled={loading}
          >
            {liveUserCoords ? "Refresh Qibla Direction" : "Enable Location"}
          </Button>
        </div>
      </div>
    </div>
  );
}
