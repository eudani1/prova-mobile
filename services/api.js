// services/api.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8082/"; 

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

/**
 * Authentication
 */
export const login = async (email, password) => {
  const resp = await api.post("/auth/login", { email, password });
  return resp.data;
};

export const register = async (name, email, password) => {
  const resp = await api.post("/auth/register", { name, email, password });
  return resp.data;
};

/**
 * Items CRUD
 */
export const getItems = async (token) => {
  const resp = await api.get("/items", { headers: { Authorization: `Bearer ${token}` } });
  return resp.data;
};

export const createItem = async (item, token) => {
  const resp = await api.post("/items", item, { headers: { Authorization: `Bearer ${token}` } });
  return resp.data;
};

export const updateItem = async (id, item, token) => {
  const resp = await api.put(`/items/${id}`, item, { headers: { Authorization: `Bearer ${token}` } });
  return resp.data;
};

export const deleteItem = async (id, token) => {
  const resp = await api.delete(`/items/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  return resp.data;
};

export default api;
