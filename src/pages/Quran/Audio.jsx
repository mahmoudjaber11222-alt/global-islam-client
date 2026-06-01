import {
  HiMiniPlay,
  HiMiniPause,
  HiMiniForward,
  HiMiniBackward,
} from "react-icons/hi2";

import { useEffect, useRef, useState } from "react";
import Loader from "../../components/common/Loader";

export default function AudioPlayer({
  audioSrc = "",
  title = "Surah Al-Fatihah",
  reciter = "Unknown Reciter",
  thumbnail = "/surah-placeholder.jpg",
  loading = false,
}) {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Play / Pause
  const toggleAudio = async () => {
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
  };

  // Audio events
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      setDuration(audio.duration || 0);
    };

    const onEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  useEffect(() => {
    async function sePlay() {
      if (audioSrc) {
        setIsPlaying(true);
        await audioRef.current.play();
      }
    }
    sePlay();
  }, [audioSrc]);
  // Format mm:ss
  const formatTime = (time) => {
    if (!time) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const progress = duration > 0 ? `${(currentTime / duration) * 100}%` : "0%";

  return (
    <>
      {/* Audio Element */}
      <audio ref={audioRef} src={audioSrc} preload="metadata" />

      <div
        className="
      w-full h-fit
        "
      >
        <div
          className="
            mx-auto flex h-20 max-w-7xl items-center justify-between
            px-4 sm:px-6
          "
        >
          {/* LEFT */}
          <div className="flex min-w-0 items-center gap-3">
            {/* Thumbnail */}
            <div
              className="
                group relative
                h-12 w-12 flex-shrink-0
                overflow-hidden rounded-2xl
                bg-gradient-to-br from-gray-700 to-gray-900
                ring-1 ring-white/10

                transition-transform duration-300
                hover:scale-[1.03]
              "
            >
              <img
                src={thumbnail}
                alt={title}
                className="
                  h-full w-full object-cover
                  transition-transform duration-500
                  group-hover:scale-110
                "
              />
            </div>

            {/* Info */}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {title}
              </p>

              <p className="truncate text-xs text-gray-400">{reciter}</p>
            </div>
          </div>

          {/* CENTER */}
          <div className="flex items-center gap-3">
            {/* Prev */}
            {/* <button
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                bg-gray-900
                text-gray-300

                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-gray-800
                hover:text-white
                active:scale-90
              "
            >
              <HiMiniBackward className="text-[18px]" />
            </button> */}

            {/* Play */}
            {loading ? (
              <Loader />
            ) : (
              <button
                onClick={toggleAudio}
                className="
              relative
              flex h-12 w-12 items-center justify-center
              overflow-hidden rounded-full
              
              bg-white text-black
              shadow-lg shadow-white/10
              
              transition-all duration-300
              hover:scale-105
              active:scale-90
              "
              >
                {/* Pulse */}
                <span
                  className={`
                    absolute inset-0 rounded-full
                    bg-white/20
                    transition-all duration-500
                    ${isPlaying ? "scale-150 opacity-0" : "scale-100 opacity-100"}
                    `}
                />

                <span className="relative z-10">
                  {isPlaying ? (
                    <HiMiniPause className="text-[22px]" />
                  ) : (
                    <HiMiniPlay className="translate-x-[1px] text-[22px]" />
                  )}
                </span>
              </button>
            )}

            {/* Next */}
            {/* <button
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                bg-gray-900
                text-gray-300

                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-gray-800
                hover:text-white
                active:scale-90
              "
            >
              <HiMiniForward className="text-[18px]" />
            </button> */}
          </div>

          {/* RIGHT */}
          {loading ? (
            <p></p>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <div className="w-44">
                {/* Progress */}
                <div
                  className="
                  group relative
                  h-1 overflow-hidden rounded-full
                  bg-gray-800
                "
                >
                  <div
                    className="
                    h-full rounded-full bg-white
                    transition-all duration-300 ease-out
                  "
                    style={{ width: progress }}
                  />

                  {/* Glow */}
                  <div
                    className="
                    absolute inset-0 opacity-0
                    transition-opacity duration-300
                    group-hover:opacity-100
                  "
                  >
                    <div
                      className="h-full rounded-full bg-white/40 blur-sm"
                      style={{ width: progress }}
                    />
                  </div>
                </div>

                {/* Time */}
                <div
                  className="
                  mt-1 flex justify-between
                  text-[10px] text-gray-500
                "
                >
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
