import axios from "axios";

const api = axios.create({
  baseURL: "https://crypto-app-backend-2lrb.onrender.com/api",
  withCredentials: true,
});

export default api;