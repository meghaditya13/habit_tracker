// Generates and stores a stable device ID in localStorage
// This is the user's "identity" for this single-user app
export function getDeviceId(): string {
  if (typeof window === "undefined") return "ssr";

  const key = "morning_bloom_device_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}
