import api from "./axios";

export const fetchTasks = async () => {
    const { data } = await api.get('/taskitems');
    return data;
}

export const findTasks = async (id) => {
    const { data } = await api.get(`/taskitems${id}`);
    return data;
}

export const addTask = async (task) => {
    const { data } = await api.post('/taskitems', task);
    return data;
}

export const updateTask = async (task) => {
    const { data } = await api.put(`/taskitems/${task.id}`, task);
    return data;
}

export const deleteTask = async (id) => {
    const { data } = await api.delete(`/taskitems/${id}`);
    return data;
}