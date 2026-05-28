import axios from "axios";

const API_BASE_URL = "http://localhost:3000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),

  register: (name: string, email: string, password: string) =>
    api.post("/auth/register", { name, email, password }),
};

// Users API
export const usersAPI = {
  getUsers: () => api.get("/users"),
  getUser: (id: string) => api.get(`/users/${id}`),
  createUser: (user: {
    name: string;
    email: string;
    password: string;
    role: string;
  }) => api.post("/users", user),
  updateUser: (
    id: string,
    user: { name: string; email: string; role: string },
  ) => api.put(`/users/${id}`, user),
  deleteUser: (id: string) => api.delete(`/users/${id}`),
};

export default api;
