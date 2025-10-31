import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9090", // backend URL
});

// ✅ Attach JWT token automatically from localStorage
api.interceptors.request.use((config) => {
  try {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
  } catch (err) {
    console.error("Failed to attach JWT token:", err);
  }
  return config;
});

export default api;
