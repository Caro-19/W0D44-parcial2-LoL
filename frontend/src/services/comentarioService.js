import api from "./api";

const listarPorChampion = async (championId) => {
  const { data } = await api.get(`/champions/${championId}/comentarios`);
  return data.comentarios;
};

const misComentarios = async () => {
  const { data } = await api.get(`/comentarios/mios`);
  return data.comentarios;
};

const crear = async (championId, comentario) => {
  const { data } = await api.post(`/champions/${championId}/comentarios`, comentario);
  return data.comentario;
};

const actualizar = async (id, comentario) => {
  const { data } = await api.put(`/comentarios/${id}`, comentario);
  return data.comentario;
};

const eliminar = async (id) => {
  const { data } = await api.delete(`/comentarios/${id}`);
  return data;
};

const darMeGusta = async (id) => {
  const { data } = await api.post(`/comentarios/${id}/like`);
  return data.comentario;
};

const darNoMeGusta = async (id) => {
  const { data } = await api.post(`/comentarios/${id}/dislike`);
  return data.comentario;
};

export default { listarPorChampion, misComentarios, crear, actualizar, eliminar, darMeGusta, darNoMeGusta };
