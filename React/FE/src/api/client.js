const BASE = import.meta.env.VITE_API_URL || "https://smit-batch-20-ru3s.vercel.app";

export const tokenStore = {
  get: () => localStorage.getItem("token"),
  set: (t) => localStorage.setItem("token", t),
  clear: () => localStorage.removeItem("token"),
};

// Backend errors come back as { status:"false", message:"<string>" } (always HTTP 500)
export async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth && tokenStore.get()) headers.Authorization = `Bearer ${tokenStore.get()}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error("Server se connection nahi ho saka. Internet check karein.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(typeof data.message === "string" ? data.message : "Something went wrong");
    err.status = res.status;
    throw err;
  }
  return data;
}
