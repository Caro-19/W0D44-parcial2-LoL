import api from "./api";

const register = async ({ nombre, email, password }) => {
  const { data } = await api.post("/auth/register", { nombre, email, password });
  return data;
};

const login = async ({ email, password }) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
};

export default { register, login };
