import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX
} from "lucide-react";
import Loader from "../../components/common/Loader";
import { useTheme } from "../../context/ThemeProvider";
import { useNavigate } from "react-router";

export default function AudioPlayer({
  audioSrc, audioRef, isPlaying, setPlaying, toggleAudio, setError,
  title = "Surah Al-Fatihah",
  reciter = "Unknown Reciter",
  thumbnail = "/surah-placeholder.jpg",
  loading = false,
  id
}) {
  const progressRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const navigate = useNavigate();
  const { colors, isDark } = useTheme();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audioSrc || !audio) return;
    let active = true;
    audio.play().catch(() => {
      if (active) setError("Playback unavailable.");
    });
    return () => {
      active = false;
      audio.pause();
    };
  }, [audioSrc, audioRef, setError]);

  const formatTime = (time) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleProgressClick = (e) => {
    if (!progressRef.current || !duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Helper for control button styles
  return (
    <>
      <audio ref={audioRef} src={audioSrc} preload="metadata"
        onEmptied={() => { setCurrentTime(0); setDuration(0); }}
        onTimeUpdate={e => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration || 0)}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 w-full">
        {/* ── Top row on mobile / Left group on desktop ── */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Thumbnail */}
          <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
            <button
              aria-label="Previous surah"
              disabled={Number(id) <= 1}
              onClick={() => {
                navigate(`/quran/surah/${Number(id) - 1}`);
              }}
              className="p-2 rounded-xl transition-colors hover:opacity-80"
              style={{ color: colors.tertiary }}
            >
              <SkipBack size={18} />
            </button>

            {loading ? (
              <div className="w-12 h-12 flex items-center justify-center">
                <Loader />
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={toggleAudio}
                className="w-11 h-11 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: colors.accent,
                  color: isDark ? colors.background : "#ffffff",
                  boxShadow: isDark
                    ? "0 10px 15px -3px rgba(0,0,0,0.5)"
                    : "0 10px 15px -3px rgba(0,0,0,0.2)"
                }}
              >
                {isPlaying ? (
                  <Pause size={20} fill="currentColor" />
                ) : (
                  <Play size={20} fill="currentColor" className="ml-0.5" />
                )}
              </motion.button>
            )}

            <button
              aria-label="Next surah"
              disabled={Number(id) >= 114}
              onClick={() => {
                navigate(`/quran/surah/${Number(id) + 1}`);
              }}
              className="p-2 rounded-xl transition-colors hover:opacity-80"
              style={{ color: colors.tertiary }}
            >
              <SkipForward size={18} />
            </button>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl overflow-hidden flex-shrink-0 border"
            style={{ borderColor: colors.border }}
          >
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
            />
            {isPlaying && (
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="flex gap-0.5">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [4, 16, 4] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.1
                      }}
                      className="w-1 bg-white rounded-full"
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Info — visible on ALL screens now */}
          <div className="flex-1 min-w-0">
            <p
              className="text-sm font-semibold truncate"
              style={{ color: colors.primary }}
            >
              {title}
            </p>
            <p className="text-xs truncate" style={{ color: colors.tertiary }}>
              {reciter}
            </p>
          </div>

          {/* Controls */}
        </div>

        {/* ── Bottom row on mobile / Right group on desktop ── */}
        <div className="flex items-center gap-2 md:gap-4 flex-1 w-full md:max-w-xs">
          <span
            className="text-[11px] font-medium tabular-nums w-10 text-right flex-shrink-0"
            style={{ color: colors.tertiary }}
          >
            {formatTime(currentTime)}
          </span>

          {/* Progress Bar — thicker on mobile for easy touch */}
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            className="relative flex-1 h-2 md:h-1.5 rounded-full cursor-pointer overflow-hidden"
            style={{
              backgroundColor: isDark ? colors.surface2 : colors.surface2
            }}
          >
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: colors.accent
              }}
              layoutId="progress"
            />
            {/* Scrubber knob — always visible on mobile */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-3 md:h-3 rounded-full shadow-lg opacity-100 md:opacity-0 md:hover:opacity-100 transition-opacity"
              style={{
                left: `calc(${progressPercent}% - 6px)`,
                backgroundColor: colors.accent
              }}
            />
          </div>

          <span
            className="text-[11px] font-medium tabular-nums w-10 flex-shrink-0"
            style={{ color: colors.tertiary }}
          >
            {formatTime(duration)}
          </span>

          {/* Volume */}
          <button
            onClick={() => {
              setIsMuted(!isMuted);
              if (audioRef.current) audioRef.current.muted = !isMuted;
            }}
            className="p-2 rounded-xl transition-colors hover:opacity-80 flex-shrink-0"
            style={{ color: colors.tertiary }}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </div>
    </>
  );
}
