import axios from "axios";

// Endereço do backend. Pode ser trocado criando frontend/.env com REACT_APP_API_URL.
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3000",
});

export default api;
