import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

if (!API_URL) {
  throw new Error("VITE_API_URL must be configured with the backend origin.");
}

const api = axios.create({
  baseURL: `${API_URL}/api/v1`,
  withCredentials: true,
});

export default api;