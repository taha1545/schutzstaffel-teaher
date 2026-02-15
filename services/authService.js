import api from './api';

// 
export const signupTeacher = async (data) => {
    const response = await api.post('/auth/teacher/signup', data);
    return response.data;
};

//  
export const loginTeacher = async (data) => {
    try{
        const response = await api.post('/auth/teacher/login', data);
        return response.data;
    } catch (error) {
        throw error;
    }
};
