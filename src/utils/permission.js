export async function requestDeviceOrientationPermission() {
  // iOS permission flow
  if (typeof DeviceOrientationEvent?.requestPermission === "function") {
    const result = await DeviceOrientationEvent.requestPermission();
    return result === "granted";
  }

  // Android / others: assume permission not required
  return true;
}
