// Set SITE_PIN in Vercel to override the default.
export const PIN = process.env.SITE_PIN || "032224";
export const COOKIE = "surprise_pass";

export async function token() {
  const data = new TextEncoder().encode(`birthday-surprise:${PIN}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}
