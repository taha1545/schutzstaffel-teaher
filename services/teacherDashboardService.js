import api from './api';

// GET /teacher/progress/:userId -> getStudentProgress(userId)
export const getStudentProgress = async (userId) => {
  const response = await api.get(`/teacher/progress/${userId}`);
  return response.data;
};

// POST /teacher/students -> addStudentToClass(data)
export const addStudentToClass = async (data) => {
  const response = await api.post('/teacher/students', data);
  return response.data;
};
