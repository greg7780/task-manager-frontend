import api from "./axios";

export const login = async (credentials) => {
  const { data } = await api.post("/authentication/login", credentials);
  return data;
};

export const register = async (payload) => {
  const { data } = await api.post("/authentication/register", payload);
  return data;
};

export const refreshToken = async (refreshToken) => {
  const { data } = await api.post("/authentication/refresh", { requestToken: refreshToken });
  return data;
};

export const checkAuth = async () => {
  await api.get("/authentication/me");
}