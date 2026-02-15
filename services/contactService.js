import api from './api';

// GET /contact -> getAllMessages(page)
export const getAllMessages = async (page = 1) => {
  const response = await api.get('/contact', { params: { page } });
  return response.data;
};

// GET /contact/:id -> getMessageById(id)
export const getMessageById = async (id) => {
  const response = await api.get(`/contact/${id}`);
  return response.data;
};

// DELETE /contact/:id -> deleteMessage(id)
export const deleteMessage = async (id) => {
  const response = await api.delete(`/contact/${id}`);
  return response.data;
};
