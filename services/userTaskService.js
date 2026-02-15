import api from './api';

// POST /user-tasks -> createUserTask(data)
export const createUserTask = async (data) => {
  const response = await api.post('/user-tasks', data);
  return response.data;
};

// GET /user-tasks -> getAllUserTasks()
export const getAllUserTasks = async () => {
  const response = await api.get('/user-tasks');
  return response.data;
};

// GET /user-tasks/user/:userId -> getUserTasksByUser(userId)
export const getUserTasksByUser = async (userId) => {
  const response = await api.get(`/user-tasks/user/${userId}`);
  return response.data;
};

// GET /user-tasks/task/:taskId -> getUserTasksByTask(taskId)
export const getUserTasksByTask = async (taskId) => {
  const response = await api.get(`/user-tasks/task/${taskId}`);
  return response.data;
};

// GET /user-tasks/:id -> getUserTaskById(id)
export const getUserTaskById = async (id) => {
  const response = await api.get(`/user-tasks/${id}`);
  return response.data;
};

// PUT /user-tasks/:id -> updateUserTask(id, data)
export const updateUserTask = async (id, data) => {
  const response = await api.put(`/user-tasks/${id}`, data);
  return response.data;
};

// DELETE /user-tasks/:id -> deleteUserTask(id)
export const deleteUserTask = async (id) => {
  const response = await api.delete(`/user-tasks/${id}`);
  return response.data;
};
