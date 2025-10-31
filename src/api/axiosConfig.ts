import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9090", // ✅ Your Spring Boot backend
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // change to true if using cookies/session
});

export default api;
