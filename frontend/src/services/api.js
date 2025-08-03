// src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // 👈 Yahan apna backend URL daalo
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
