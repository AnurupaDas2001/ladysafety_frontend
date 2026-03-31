import axios from "axios";
import Cookies from "js-cookie";

const isLocal = typeof window !== "undefined" && window.location.hostname === "localhost";

const axiosInstance = axios.create({
  // baseURL: isLocal
  //   ? "http://localhost:3003/api"
   baseURL : "https://ladysafety-backend-1.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

axiosInstance.interceptors.request.use((config) => {
  const token = Cookies.get("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axiosInstance;