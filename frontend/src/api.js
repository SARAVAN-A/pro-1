// src/api.js
const API_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:8000"
    : "https://pro1-1-back.onrender.com";

export async function sendMessage(userMessage) {
  try {
    const res = await fetch(`${API_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });

    if (!res.ok) throw new Error("Server error");
    const data = await res.json();
    return data.conversation;
  } catch (err) {
    console.error("Error sending message:", err);
    return [{ role: "bot", content: "⚠️ Unable to connect to backend." }];
  }
}
