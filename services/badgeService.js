import api from './api';

// GET /badges -> getAllBadges(page)
export const getAllBadges = async (page = 1, limit = 8) => {
    const response = await api.get('/badges', { params: { page, limit } });
    return response.data;
};

// GET /badges/:id -> getBadgeById(id)
export const getBadgeById = async (id) => {
    const response = await api.get(`/badges/${id}`);
    return response.data;
};

export const createBadge = async (formData) => {
    const response = await api.post('/badges', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

// PUT /badges/:id -> updateBadge(id, data)
export const updateBadge = async (id, data) => {
    const response = await api.put(`/badges/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

// DELETE /badges/:id -> deleteBadge(id)
export const deleteBadge = async (id) => {
    const response = await api.delete(`/badges/${id}`);
    return response.data;
};
