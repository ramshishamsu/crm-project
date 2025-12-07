// Axios instance + interceptor that attaches JWT token automatically.
import axios from "axios";

// Create an axios instance with default settings
const api = axios.create({
  // Base URL for all API requests (use environment variable or fallback)
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:5000/api",
  
  // Request timeout in milliseconds
  timeout: 10000
});

// Attach JWT token from localStorage to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // get token from localStorage
  if (token) {
    // Set Authorization header with Bearer token
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
