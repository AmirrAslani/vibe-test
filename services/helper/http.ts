import axios from "axios";
import Cookies from "js-cookie";

// create instance axios
const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api",
  headers: {
    "Content-Type": "application/json",
  },
  // withCredentials: true,
});

// add token to each request
http.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = Cookies.get("accessToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// manage responses
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("token is invalid or expired");
      Cookies.remove("accessToken");
    }
    return Promise.reject(error);
  }
);

export default http;
