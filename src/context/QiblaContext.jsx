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
      liveUserCoords.longitude,
    );
  }, [liveUserCoords]);

  // ========================
  // ROTATION
  // ========================
  const rotation = useMemo(() => {
    let raw = (bearing - compassHeading) % 360;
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
    // Android — prefer absolute orientation if available
    else if (event.absolute && typeof event.alpha === "number") {
      heading = (360 - event.alpha) % 360;
    }
    // Fallback
    else if (typeof event.alpha === "number") {
      heading = (360 - event.alpha) % 360;
    }

    if (heading == null) return;
    heading = ((heading % 360) + 360) % 360;

    setCompassHeading((prev) => {
      // Circular interpolation across 0°/360° boundary
      let diff = heading - prev;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      let smoothed = prev + diff * 0.15; // 0.15 = smoothing factor
      return ((smoothed % 360) + 360) % 360;
    });
  }

  // ========================
  // INIT COMPASS (FIXED)
  // ========================
  async function enableCompassHandler() {
    setLoading(true);
    setError("");

    try {
      const isSupported = "DeviceOrientationEvent" in window;
      const granted = await requestDeviceOrientationPermission?.();

      if (!isSupported || granted === false) {
        setError("Compass not supported or permission denied");
        setLoading(false);
        return;
      }

      // Remove old listeners
      if (orientationRef.current) {
        window.removeEventListener("deviceorientation", orientationRef.current);
        window.removeEventListener(
          "deviceorientationabsolute",
          orientationRef.current,
        );
      }

      orientationRef.current = handleOrientation;

      // Use absolute on Android if available
      if ("ondeviceorientationabsolute" in window) {
        window.addEventListener(
          "deviceorientationabsolute",
          orientationRef.current,
          { passive: true },
        );
      } else {
        window.addEventListener("deviceorientation", orientationRef.current, {
          passive: true,
        });
      }

      getLocation();
    } catch (err) {
      console.error(err);
      setError("Failed to start compass");
      setLoading(false);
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
          longitude: pos.coords.longitude,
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
        maximumAge: 10000,
      },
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
          longitude: pos.coords.longitude,
        });
      },
      (err) => {
        setError(err?.message || "Location error");
      },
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
        window.removeEventListener("deviceorientationabsolute", orientationRef.current);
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
        enableCompassHandler,
      }}
    >
      {children}
    </qiblaContext.Provider>
  );
}

export default {
  qiblaContext,
  QiblaContext,
};
