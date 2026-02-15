import api from './api';

export const getDashboardData = async () => {
    const response = await api.get('/teacher/dashboard');
    return response.data;
    /*
    {
    "success": true,
    "data": {
        "totalGoals": 1,
        "totalStudents": 0,
        "totalTasksPending": 0,
        "totalTasksCompleted": 1
    }
     }
    */
};

export const getRankingWeekly = async () => {
    const response = await api.get('/users/most-active-week');
    return response.data;
    /*
{
    "success": true,
    "users": [
        {
            "id": 1,
            "fullName": "taha",
            "email": "mansouritaha675@gmail.com",
            "grade": "ING-4",
            "xpPoints": 0,
            "completedCount": 1
        }
    ],
    "pagination": {
        "page": 1,
        "limit": 10
    }
}
*/
};


export const getLatestTasks = async () => {
    const response = await api.get('/tasks');
    return response.data;
    /*
    {
    "success": true,
    "tasks": [
        {
            "id": 1,
            "title": "lab1",
            "description": "dsafsafsa",
            "deadline": "2026-02-15T00:00:00.000Z",
            "taskKey": null,
            "isUsedKey": false
        }
    */
};

export const upcomingDeadlines = async () => {
    const response = await api.get('/tasks/deadline?order=asc');
    return response.data;
    /*
    {
    "success": true,
    "tasks": [
        {
            "id": 1,
            "title": "lab1",
            "description": "dsafsafsa",
            "deadline": "2026-02-15T00:00:00.000Z",
            "taskKey": null,
            "isUsedKey": false
        }
    ],
    */
};

