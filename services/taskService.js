import api from './api';


// POST /tasks -> createTask(data)
export const createTask = async (data) => {
  const response = await api.post('/tasks', data);
  return response.data;
};


// GET /tasks -> getAllTasks(page, limit)
export const getAllTasks = async (page = 1, limit = 15) => {
  const response = await api.get('/tasks', { params: { page, limit } });
  return response.data;
};


// GET /tasks/goal/:goalId -> getTasksByGoal(goalId, page, limit)
export const getTasksByGoal = async (goalId, page = 1, limit = 15) => {
  const response = await api.get(`/tasks/goal/${goalId}`, { params: { page, limit } });
  return response.data;
};

// GET /tasks/:id -> getTaskById(id)
export const getTaskById = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

// POST /tasks/:id/assign -> assignTask(id, userId)
// Accept either a single userId or an array of userIds for bulk assignment
export const assignTask = async (idOrTask, userIdsOrUserId) => {
  const id = idOrTask && (idOrTask.id || idOrTask._id) ? (idOrTask.id || idOrTask._id) : idOrTask;
  const payload = Array.isArray(userIdsOrUserId)
    ? { userIds: userIdsOrUserId }
    : { userId: userIdsOrUserId };

  const response = await api.post(`/tasks/${id}/assign`, payload);
  return response.data;
};

// PUT /tasks/:id -> updateTask(id, data)
export const updateTask = async (idOrTask, data) => {
  const id = idOrTask && (idOrTask.id || idOrTask._id) ? (idOrTask.id || idOrTask._id) : idOrTask;
  const response = await api.put(`/tasks/${id}`, data);
  return response.data;
};

// DELETE /tasks/:id -> deleteTask(id)
export const deleteTask = async (idOrTask) => {
  const id = idOrTask && (idOrTask.id || idOrTask._id) ? (idOrTask.id || idOrTask._id) : idOrTask;
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};
