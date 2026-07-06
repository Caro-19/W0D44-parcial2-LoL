import api from "./api";

const listar = async (filtros = {}) => {
  const params = {};
  if (filtros.rolPrincipal) params.rolPrincipal = filtros.rolPrincipal;
  if (filtros.region) params.region = filtros.region;

  const { data } = await api.get("/champions", { params });
  return data;
};

const obtener = async (id) => {
  const { data } = await api.get(`/champions/${id}`);
  return data.champion;
};

const crear = async (champion) => {
  const { data } = await api.post("/champions", champion);
  return data.champion;
};

const actualizar = async (id, champion) => {
  const { data } = await api.put(`/champions/${id}`, champion);
  return data.champion;
};

const eliminar = async (id) => {
  const { data } = await api.delete(`/champions/${id}`);
  return data;
};

export default { listar, obtener, crear, actualizar, eliminar };
