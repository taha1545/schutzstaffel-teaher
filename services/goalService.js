import api from './api';

// POST /goals -> createGoal(data)
export const createGoal = async (data) => {
  const response = await api.post('/goals', data);
  return response.data;
};

// GET /goals -> getAllGoals() with pagination
export const getAllGoals = async (page = 1, limit = 15) => {
  const response = await api.get(`/goals?page=${page}&limit=${limit}`);
  return response.data;
};

// GET /goals/teacher/:teacherId -> getGoalsByTeacher(teacherId) with pagination
export const getGoalsByTeacher = async (teacherId, page = 1, limit = 15) => {
  const response = await api.get(`/goals/teacher/${teacherId}?page=${page}&limit=${limit}`);
  return response.data;
};

// GET /goals/:id -> getGoalById(id)
export const getGoalById = async (id) => {
  const response = await api.get(`/goals/${id}`);
  return response.data;
};

// PUT /goals/:id -> updateGoal(id, data)
export const updateGoal = async (id, data) => {
  const response = await api.put(`/goals/${id}`, data);
  return response.data;
};

// DELETE /goals/:id -> deleteGoal(id)
export const deleteGoal = async (id) => {
  const response = await api.delete(`/goals/${id}`);
  return response.data;
};
