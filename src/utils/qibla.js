// get exact user coordintaes , so it get best result

export function calculateQiblaDirection(latitude, longitude) {
  const KAABA_LAT = 21.4225;
  const KAABA_LNG = 39.8262;

  const toRadians = (deg) => (deg * Math.PI) / 180;
  const toDegrees = (rad) => (rad * 180) / Math.PI;

  const lat1 = toRadians(latitude);
  const lon1 = toRadians(longitude);

  const lat2 = toRadians(KAABA_LAT);
  const lon2 = toRadians(KAABA_LNG);

  const deltaLon = lon2 - lon1;

  const y = Math.sin(deltaLon);

  const x =
    Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(deltaLon);

  let bearing = Math.atan2(y, x);

  bearing = toDegrees(bearing);

  return (bearing + 360) % 360;
}
