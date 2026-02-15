import api from './api';

// GET /teachers -> getAllTeachers()
export const getAllTeachers = async () => {
  const response = await api.get('/teachers');
  return response.data;
};

// GET /teachers/:id -> getTeacherById(id)
export const getTeacherById = async (id) => {
  const response = await api.get(`/teachers/${id}`);
  return response.data;
};

// PUT /teachers/:id -> updateTeacher(id, data)
export const updateTeacher = async (id, data) => {
  const response = await api.put(`/teachers/${id}`, data);
  return response.data;
};

// post /auth/reset-password -> updatePassword(id, data)
export const updatePassword = async (data) => {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
};

// GET /teachers/me -> getTeacher()
export const getTeacher = async () => {
  const response = await api.get(`/teacher/me`);
  return response.data;
};
