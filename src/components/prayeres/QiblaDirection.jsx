import useQibla from "../../hooks/useQibla";
import Compass from "../../components/prayeres/Compass";
import Toast from "../common/Toast";
import Button from "../common/Button";
import Loader from "../common/Loader";
import { useEffect, useState } from "react";

function QiblaDirection() {
  const [loading, setLoading] = useState(false);
  const {
    bearing,
    liveUserCoords,
    error,
    rotation,
    getLocation,
    enableCompass,
    enableCompassHandler
  } = useQibla();
  async function startQibla() {
    try {
      setLoading(true);
      await enableCompassHandler();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className="
        min-h-screen
        bg-gradient-to-br
        from-emerald-50
        via-white
        to-emerald-100
        flex items-center justify-center
        px-4 py-10
      "
    >
      <div
        className="
          w-full max-w-4xl
          bg-white/70
          backdrop-blur-xl
          border border-white/30
          rounded-3xl
          shadow-[0_10px_50px_rgba(0,0,0,0.08)]
          p-6 sm:p-10
        "
      >
        {/* header */}
        <div className="text-center">
          <p
            className="
              text-emerald-600
              font-semibold
              tracking-wide
              uppercase
              text-sm
            "
          >
            Qibla Finder
          </p>

          <h1
            className="
              mt-3
              text-3xl sm:text-5xl
              font-bold
              tracking-tight
              text-neutral-900
            "
          >
            Find the Qibla Direction
          </h1>

          <p
            className="
              mt-4
              text-neutral-600
              max-w-xl
              mx-auto
              leading-relaxed
            "
          >
            Allow location and compass access to accurately determine the
            direction of the Kaaba from your current position.
          </p>
        </div>

        {/* compass */}
        <div className="mt-10 flex justify-center">
          <Compass rotation={rotation || bearing} />
        </div>

        {/* info cards */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            sm:grid-cols-3
            gap-4
          "
        >
          <div
            className="
              rounded-2xl
              bg-white/80
              border border-neutral-100
              p-5
              shadow-sm
            "
          >
            <p className="text-sm text-neutral-500">Qibla Bearing</p>

            <h3 className="mt-2 text-2xl font-bold text-neutral-900">
              {bearing ? `${Math.round(bearing)}°` : "--"}
            </h3>
          </div>

          <div
            className="
              rounded-2xl
              bg-white/80
              border border-neutral-100
              p-5
              shadow-sm
            "
          >
            <p className="text-sm text-neutral-500">Latitude</p>

            <h3 className="mt-2 text-lg font-semibold text-neutral-900 truncate">
              {liveUserCoords?.latitude || "--"}
            </h3>
          </div>

          <div
            className="
              rounded-2xl
              bg-white/80
              border border-neutral-100
              p-5
              shadow-sm
            "
          >
            <p className="text-sm text-neutral-500">Longitude</p>

            <h3 className="mt-2 text-lg font-semibold text-neutral-900 truncate">
              {liveUserCoords?.longitude || "--"}
            </h3>
          </div>
        </div>

        {/* loading */}
        {loading && (
          <span>{<Loader label={"Getting your location..."} />}</span>
        )}

        {/* button */}
        <div className="flex justify-end items-center py-6">
          <Button
            theme="success"
            size="lg"
            onClick={startQibla}
            disabled={loading}
          >
            {liveUserCoords ? "Refresh Qibla Direction" : "Enable Location"}
          </Button>
        </div>
        {/* error */}
        {error && (
          <div className="absolute inset-0 w-full mx-auto h-10">
            <Toast theme="error" title="Permission Denied" msg={error} />
          </div>
        )}
      </div>
    </section>
  );
}

export default QiblaDirection;
