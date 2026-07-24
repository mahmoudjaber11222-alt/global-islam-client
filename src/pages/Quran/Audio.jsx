import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Shuffle
} from "lucide-react";
import Loader from "../../components/common/Loader";
import { useTheme } from "../../context/ThemeProvider";
import { useNavigate, useSearchParams } from "react-router";

export default function AudioPlayer({
  audioSrc = "",
  title = "Surah Al-Fatihah",
  reciter = "Unknown Reciter",
  thumbnail = "/surah-placeholder.jpg",
  loading = false,
  id
}) {
  // const id = useSearchParams();
  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const navigate = useNavigate();
  const { colors, isDark } = useTheme();

  const toggleAudio = useCallback(async () => {
    if (!audioRef.current) return;
    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
      }
      setIsPlaying((prev) => !prev);
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      if (!isLooping) setIsPlaying(false);
      else {
        audio.currentTime = 0;
        audio.play();
      }
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", onEnded);
    };
  }, [isLooping]);

  useEffect(() => {
    if (audioSrc && audioRef.current) {
      audioRef.current.src = audioSrc;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [audioSrc]);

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
  const getControlStyle = (active) => ({
    color: active ? colors.accent : colors.tertiary,
    backgroundColor: active ? colors.accentMuted : "transparent"
  });

  return (
    <>
      <audio ref={audioRef} preload="metadata" />
      <div className="flex items-center gap-4">
        {/* Thumbnail */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 border"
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

        {/* Info */}
        <div className="flex-1 min-w-0 hidden sm:block">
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
        <div className="flex items-center gap-2">
          {/* <button
            onClick={() => setIsShuffling(!isShuffling)}
            className="p-2 rounded-xl transition-all duration-200 hover:opacity-80"
            style={getControlStyle(isShuffling)}
          >
            <Shuffle size={16} />
          </button> */}

          <button
            onClick={() => {
              if (id - 1 <= 0) {
                return;
              }
              console.log(id);
              navigate(`/quran/surah/${Number(id) - 1}`);
              console.log("next clicked");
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
              className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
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
            className="p-2 rounded-xl transition-colors hover:opacity-80"
            style={{ color: colors.tertiary }}
            onClick={() => {
              if (id + 1 > 114) {
                return;
              }
              navigate(`/quran/surah/${Number(id) + 1}`);
              console.log("next clicked");
            }}
          >
            <SkipForward size={18} />
          </button>

          {/* <button
            onClick={() => setIsLooping(!isLooping)}
            className="p-2 rounded-xl transition-all duration-200 hover:opacity-80"
            style={getControlStyle(isLooping)}
          >
            <Repeat size={16} />
          </button> */}
        </div>

        {/* Progress & Volume */}
        <div className="hidden md:flex items-center gap-4 flex-1 max-w-xs">
          <span
            className="text-[11px] font-medium tabular-nums w-10 text-right"
            style={{ color: colors.tertiary }}
          >
            {formatTime(currentTime)}
          </span>

          {/* Progress Bar */}
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            className="relative flex-1 h-1.5 rounded-full cursor-pointer overflow-hidden"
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
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full shadow-lg opacity-0 hover:opacity-100 transition-opacity"
              style={{
                left: `calc(${progressPercent}% - 6px)`,
                backgroundColor: colors.accent
              }}
            />
          </div>

          <span
            className="text-[11px] font-medium tabular-nums w-10"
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
            className="p-2 rounded-xl transition-colors hover:opacity-80"
            style={{ color: colors.tertiary }}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </div>
    </>
  );
}
