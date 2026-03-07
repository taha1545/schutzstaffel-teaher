import api from './api';

// GET /users -> getAllUsers(page)
export const getAllUsers = async (page = 1) => {
  const response = await api.get('/users', { params: { page } });
  return response.data;
};

// GET / -> 
export const CheckServer = async () => {
  const response = await api.get('/contact');
  return response.data;
};

// GET /users/:id -> getUserById(id)
export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// GET /users/search?q= -> searchUsers(query, page)
export const searchUsers = async (query, page = 1, limit = 30) => {
  const response = await api.get('/users/search', {
    params: { query: query, page, limit },
  });
  return response.data;
};

// GET /users with dynamic filters -> getFilteredUsers(params)
export const getFilteredUsers = async (params = {}) => {
  // params can include: page, grade
  const response = await api.get('/users', { params });
  return response.data;
};

// GET /users/by-goal/:goalId -> getUsersByGoal(goalId, page)
export const getUsersByGoal = async (goalId, page = 1, limit = 50) => {
  const response = await api.get(`/users/by-goal/${goalId}`, { params: { page, limit } });
  return response.data;
};

// PUT /users/:id -> updateUser(id, data)
export const updateUser = async (id, data) => {
  const response = await api.put(`/users/${id}`, data);
  return response.data;
};

// DELETE /users/:id -> deleteUser(id)
export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

// GET /users/ranking?page= -> getRanking(page)
export const getRanking = async (page = 1) => {
  const response = await api.get("/users/ranking", { params: { page } });
  return response.data;
};

// ... existing imports

// POST /users -> createUser(data)
export const createUser = async (data) => {
  const response = await api.post('/auth/student/signup', data);
  return response.data;
};

export const getGrades = async () => {
  const response = await api.get('/grades');
  return response.data;
};

export const getStudentDetails = async (id) => {
  const response = await api.get(`/teacher/progress/${id}`);
  return response.data;
};
