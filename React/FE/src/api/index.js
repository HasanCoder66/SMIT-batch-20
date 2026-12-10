import { request } from "./client.js";

export const authApi = {
  login: (b) => request("/api/auth/login", { method: "POST", body: b }),
  verifyOtp: (b) => request("/api/auth/verify-otp", { method: "POST", body: b }),
  resendOtp: (b) => request("/api/auth/resend-otp", { method: "POST", body: b }),
  forgotPassword: (b) => request("/api/auth/forgot-password", { method: "POST", body: b }),
  updatePassword: (b) => request("/api/auth/update-password", { method: "POST", body: b }),
};

export const userApi = {
  signup: (b) => request("/api/users/signup", { method: "POST", body: b }),
  me: () => request("/api/users/me", { auth: true }),
  update: (b) => request("/api/users", { method: "PUT", body: b, auth: true }),
  remove: () => request("/api/users", { method: "DELETE", auth: true }),
};

export const productApi = {
  create: (b) => request("/api/products", { method: "POST", body: b, auth: true }),
};
