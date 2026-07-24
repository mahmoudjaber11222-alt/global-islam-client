import { createContext, useEffect, useMemo, useRef, useState } from "react";

import { calculateQiblaDirection } from "../utils/qibla";
import { requestDeviceOrientationPermission } from "../utils/permission";

const qiblaContext = createContext(null);

export function QiblaContext({ children }) {
  const [error, setError] = useState("");
  const [liveUserCoords, setLiveUserCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [compassHeading, setCompassHeading] = useState(0);

  const watchIdRef = useRef(null);
  const orientationRef = useRef(null);

  // ========================
  // QIBLA BEARING
  // ========================
  const bearing = useMemo(() => {
    if (!liveUserCoords) return 0;

    return calculateQiblaDirection(
      liveUserCoords.latitude,
      liveUserCoords.longitude
    );
  }, [liveUserCoords]);

  // ========================
  // ROTATION
  // ========================
  const rotation = useMemo(() => {
    let raw = (bearing - compassHeading) % 360;
    // Normalize to -180...180 for shortest rotation path
    if (raw > 180) raw -= 360;
    if (raw < -180) raw += 360;
    return raw;
  }, [bearing, compassHeading]);
  // ========================
  // ORIENTATION HANDLER
  // ========================
  function handleOrientation(event) {
    let heading = null;

    // iOS
    if (typeof event.webkitCompassHeading === "number") {
      heading = event.webkitCompassHeading;
    }
    // Android
    else if (typeof event.alpha === "number") {
      heading = 360 - event.alpha;
    }

    if (heading == null) return;

    heading = ((heading % 360) + 360) % 360;

    setCompassHeading((prev) => prev * 0.85 + heading * 0.15);
  }

  // ========================
  // INIT COMPASS (FIXED)
  // ========================
  async function enableCompassHandler() {
    try {
      const isSupported = "DeviceOrientationEvent" in window;

      const granted = await requestDeviceOrientationPermission?.();

      if (!isSupported || granted === false) {
        setError("Compass not supported or permission denied");
        setLoading(false);
        return;
      }

      // ❌ REMOVE OLD LISTENER FIRST (critical fix)
      if (orientationRef.current) {
        window.removeEventListener("deviceorientation", orientationRef.current);
      }

      orientationRef.current = handleOrientation;

      window.addEventListener("deviceorientation", orientationRef.current, {
        passive: true
      });

      getLocation();
    } catch (err) {
      console.log(err);
      setError("Failed to start compass");
    }
  }

  // ========================
  // LOCATION
  // ========================
  function getLocation() {
    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLiveUserCoords({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        });

        setLoading(false);
      },
      (err) => {
        setError(err?.message || "Location error");
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 10000
      }
    );
  }

  // ========================
  // LIVE TRACKING
  // ========================
  function startLocationTracking() {
    setError("");

    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    stopLocationTracking();

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setLiveUserCoords({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        });
      },
      (err) => {
        setError(err?.message || "Location error");
      }
    );
  }

  function stopLocationTracking() {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
  }

  // ========================
  // CLEANUP (IMPORTANT FIX)
  // ========================
  useEffect(() => {
    return () => {
      stopLocationTracking();

      if (orientationRef.current) {
        window.removeEventListener("deviceorientation", orientationRef.current);
      }
    };
  }, []);

  return (
    <qiblaContext.Provider
      value={{
        bearing,
        rotation,
        compassHeading,
        liveUserCoords,
        error,
        loading,
        getLocation,
        startLocationTracking,
        stopLocationTracking,
        enableCompassHandler
      }}
    >
      {children}
    </qiblaContext.Provider>
  );
}

export default {
  qiblaContext,
  QiblaContext
};
