const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function sendContactMessage(payload) {
  const response = await fetch(API_URL + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "Could not send your message.");
  return result;
}
